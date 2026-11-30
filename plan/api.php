<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, private');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');

function svar(int $status, array $body): never {
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if (empty($_SERVER['HTTPS']) || $_SERVER['HTTPS'] === 'off') svar(403, ['error' => 'Brug HTTPS.']);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') svar(405, ['error' => 'Metoden understøttes ikke.']);
$configFile = dirname(__DIR__, 2) . '/plan-config.php';
if (!is_file($configFile)) svar(503, ['error' => 'Planens serveropsætning mangler. Kontakt den, der administrerer webhotellet.']);
$config = require $configFile;
if (!is_array($config) || empty($config['password_hash']) || empty($config['data_file']) || !is_string($config['data_file'])) svar(503, ['error' => 'Planens serveropsætning er ugyldig.']);

ini_set('session.use_strict_mode', '1');
ini_set('session.cookie_httponly', '1');
ini_set('session.cookie_secure', '1');
ini_set('session.cookie_samesite', 'Strict');
session_start();
$csrf = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
if (!isset($_SESSION['csrf']) || !is_string($csrf) || !hash_equals($_SESSION['csrf'], $csrf)) svar(403, ['error' => 'Sessionen er udløbet. Genindlæs siden og prøv igen.']);
$input = json_decode(file_get_contents('php://input') ?: '', true);
if (!is_array($input)) svar(400, ['error' => 'Ugyldig forespørgsel.']);
$action = $input['action'] ?? '';

if ($action === 'login') {
    if (!empty($_SESSION['login_pause_until']) && $_SESSION['login_pause_until'] > time()) svar(429, ['error' => 'For mange forsøg. Vent lidt, og prøv igen.']);
    $password = $input['password'] ?? '';
    if (!is_string($password) || !password_verify($password, $config['password_hash'])) {
        $_SESSION['login_forsog'] = ($_SESSION['login_forsog'] ?? 0) + 1;
        if ($_SESSION['login_forsog'] >= 8) {
            $_SESSION['login_pause_until'] = time() + 900;
            $_SESSION['login_forsog'] = 0;
        }
        svar(401, ['error' => 'Kodeordet passer ikke.']);
    }
    session_regenerate_id(true);
    $_SESSION['plan_logged_in'] = true;
    $_SESSION['plan_auth'] = hash('sha256', (string) $config['password_hash']);
    unset($_SESSION['login_forsog'], $_SESSION['login_pause_until']);
    $_SESSION['csrf'] = bin2hex(random_bytes(32));
    svar(200, ['ok' => true, 'csrf' => $_SESSION['csrf']]);
}
if ($action === 'logout') {
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', ['expires' => time() - 42000, 'path' => $params['path'], 'domain' => $params['domain'], 'secure' => true, 'httponly' => true, 'samesite' => 'Strict']);
    }
    session_destroy();
    svar(200, ['ok' => true]);
}
if (empty($_SESSION['plan_logged_in']) || empty($_SESSION['plan_auth']) || !hash_equals(hash('sha256', (string) $config['password_hash']), $_SESSION['plan_auth'])) svar(401, ['error' => 'Log ind for at fortsætte.']);
$dataFile = $config['data_file'];
$documentRoot = realpath($_SERVER['DOCUMENT_ROOT'] ?? '') ?: '';
$targetPath = str_replace('\\', '/', $dataFile);
if ($documentRoot !== '' && str_starts_with($targetPath, rtrim(str_replace('\\', '/', $documentRoot), '/') . '/')) svar(503, ['error' => 'Opgavelageret skal ligge uden for public_html.']);
$dataDirectory = dirname($dataFile);
if (!is_dir($dataDirectory) && !mkdir($dataDirectory, 0700, true) && !is_dir($dataDirectory)) svar(500, ['error' => 'Kunne ikke oprette den private datamappe.']);
$lockFile = $dataFile . '.lock';
$lock = @fopen($lockFile, 'c');
if (!$lock || !flock($lock, LOCK_EX)) svar(500, ['error' => 'Kunne ikke låse opgavelageret.']);

function laesData(string $path): ?array {
    if (!is_file($path)) return null;
    $data = json_decode((string) file_get_contents($path), true);
    return is_array($data) && isset($data['opgaver']) && is_array($data['opgaver']) ? $data : null;
}
function gemData(string $path, array $data): void {
    $dir = dirname($path);
    if (!is_dir($dir) && !mkdir($dir, 0700, true) && !is_dir($dir)) throw new RuntimeException('Kunne ikke oprette datamappen.');
    if (is_file($path)) {
        $backupDir = $dir . '/plan-backups';
        if (!is_dir($backupDir) && !mkdir($backupDir, 0700, true) && !is_dir($backupDir)) throw new RuntimeException('Kunne ikke oprette backupmappen.');
        $backup = $backupDir . '/opgaver-' . gmdate('Ymd-His') . '-' . bin2hex(random_bytes(3)) . '.json';
        if (!copy($path, $backup)) throw new RuntimeException('Backup kunne ikke gemmes; ændringen blev afbrudt.');
        chmod($backup, 0600);
    }
    $tmp = $path . '.tmp-' . bin2hex(random_bytes(5));
    $json = json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
    if (file_put_contents($tmp, $json . "\n", LOCK_EX) === false) throw new RuntimeException('Opgaverne kunne ikke skrives.');
    chmod($tmp, 0600);
    if (!rename($tmp, $path)) { @unlink($tmp); throw new RuntimeException('Opgaverne kunne ikke gemmes.'); }
}
function gyldigDato(mixed $date): bool {
    if ($date === null || $date === '') return true;
    if (!is_string($date) || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) return false;
    $parsed = DateTime::createFromFormat('!Y-m-d', $date);
    return $parsed && $parsed->format('Y-m-d') === $date;
}

try {
    $data = laesData($dataFile);
    if ($action === 'import' && $data === null) {
        if (is_file($dataFile)) svar(500, ['error' => 'Serverens opgavefil findes, men kunne ikke læses. Startimporten blev afbrudt for at beskytte dataene.']);
        $seed = $input['plan'] ?? null;
        if (!is_array($seed) || !isset($seed['opgaver'], $seed['start'], $seed['uger'], $seed['personer']) || !is_array($seed['opgaver'])) svar(400, ['error' => 'Startdataene kunne ikke læses.']);
        $tasks = $seed['opgaver'];
        foreach ($tasks as &$seedTask) {
            $seedTask['deadline'] = null;
            $seedTask['relateret'] = null;
            $note = (string) ($seedTask['note'] ?? '');
            if (preg_match('/^Deadline:\s*(\d{4}-\d{2}-\d{2})/mi', $note, $deadlineMatch)) $seedTask['deadline'] = $deadlineMatch[1];
            if (preg_match('/^Hænger sammen med:.*?opgave\s+#?(\d+)/miu', $note, $relationMatch)) $seedTask['relateret'] = (int) $relationMatch[1];
            $seedTask['note'] = preg_replace('/^(?:Deadline:.*|Hænger sammen med:.*)\R?/miu', '', $note) ?? $note;
        }
        unset($seedTask);
        $data = ['start' => $seed['start'], 'uger' => (int) $seed['uger'], 'personer' => $seed['personer'], 'opgaver' => $tasks];
        gemData($dataFile, $data);
        svar(200, ['ok' => true, 'plan' => $data]);
    }
    if ($action === 'read') {
        if ($data === null) {
            if (is_file($dataFile)) svar(500, ['error' => 'Serverens opgavefil kunne ikke læses. Kontakt den, der administrerer webhotellet.']);
            svar(200, ['needs_import' => true]);
        }
        svar(200, ['plan' => $data]);
    }
    if ($action === 'save') {
        $task = $input['task'] ?? null;
        if (!is_array($task) || trim((string) ($task['titel'] ?? '')) === '' || !is_array($task['ejere'] ?? null) || count($task['ejere']) === 0) svar(422, ['error' => 'Titel og mindst én ansvarlig skal udfyldes.']);
        if (!gyldigDato($task['dato'] ?? null) || !gyldigDato($task['deadline'] ?? null)) svar(422, ['error' => 'Dato og deadline skal være gyldige datoer i formatet ÅÅÅÅ-MM-DD.']);
        if (!in_array($task['status'] ?? '', ['ikke-startet', 'i-gang', 'faerdig'], true)) svar(422, ['error' => 'Status er ugyldig.']);
        if (!is_array($data)) svar(409, ['error' => 'Opgavelageret er ikke initialiseret endnu.']);
        $validOwners = $data['personer'] ?? [];
        foreach ($task['ejere'] as $owner) if (!is_string($owner) || !array_key_exists($owner, $validOwners)) svar(422, ['error' => 'En ansvarlig er ugyldig.']);
        $task['titel'] = trim((string) $task['titel']);
        $task['dato'] = ($task['dato'] ?? '') === '' ? null : $task['dato'];
        $task['deadline'] = ($task['deadline'] ?? '') === '' ? null : $task['deadline'];
        $task['note'] = (string) ($task['note'] ?? '');
        $task['tid'] = (string) ($task['tid'] ?? '');
        $task['links'] = is_array($task['links'] ?? null) ? $task['links'] : [];
        foreach ($task['links'] as $link) {
            if (!is_array($link) || !is_string($link['url'] ?? null) || !preg_match('/^https?:\/\//i', $link['url'])) svar(422, ['error' => 'Links skal begynde med https:// eller http://.']);
        }
        $task['relateret'] = isset($task['relateret']) && $task['relateret'] !== '' ? (int) $task['relateret'] : null;
        if (isset($task['id'])) {
            $found = false;
            foreach ($data['opgaver'] as $index => $old) if ((int) $old['id'] === (int) $task['id']) { $data['opgaver'][$index] = $task; $found = true; break; }
            if (!$found) svar(404, ['error' => 'Opgaven findes ikke længere. Genindlæs siden.']);
        } else {
            $task['id'] = count($data['opgaver']) ? max(array_map(static fn($o) => (int) $o['id'], $data['opgaver'])) + 1 : 1;
            $data['opgaver'][] = $task;
        }
        gemData($dataFile, $data);
        svar(200, ['ok' => true, 'plan' => $data]);
    }
    if ($action === 'delete') {
        $id = (int) ($input['id'] ?? 0);
        if (!is_array($data)) svar(409, ['error' => 'Opgavelageret er ikke initialiseret endnu.']);
        $oldCount = count($data['opgaver']);
        $data['opgaver'] = array_values(array_filter($data['opgaver'], static fn($task) => (int) $task['id'] !== $id));
        if (count($data['opgaver']) === $oldCount) svar(404, ['error' => 'Opgaven findes ikke længere.']);
        gemData($dataFile, $data);
        svar(200, ['ok' => true, 'plan' => $data]);
    }
    svar(400, ['error' => 'Ukendt handling.']);
} catch (Throwable $error) {
    svar(500, ['error' => 'Serveren kunne ikke gemme opgaven.']);
} finally {
    flock($lock, LOCK_UN);
    fclose($lock);
}
