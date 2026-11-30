<?php
declare(strict_types=1);

// Hele planen kræver HTTPS og en aktiv fælles team-session.
if (empty($_SERVER['HTTPS']) || $_SERVER['HTTPS'] === 'off') {
    $host = $_SERVER['HTTP_HOST'] ?? '';
    if ($host !== '') {
        header('Location: https://' . $host . ($_SERVER['REQUEST_URI'] ?? '/plan/'), true, 301);
        exit;
    }
    http_response_code(400);
    exit('HTTPS er påkrævet.');
}

ini_set('session.use_strict_mode', '1');
ini_set('session.cookie_httponly', '1');
ini_set('session.cookie_secure', '1');
ini_set('session.cookie_samesite', 'Strict');
session_start();

if (empty($_SESSION['csrf'])) {
    $_SESSION['csrf'] = bin2hex(random_bytes(32));
}
$configFile = dirname(__DIR__, 2) . '/plan-config.php';
$config = is_file($configFile) ? require $configFile : null;
$authFingerprint = is_array($config) && isset($config['password_hash']) ? hash('sha256', (string) $config['password_hash']) : '';
$loggedIn = !empty($_SESSION['plan_logged_in']) && $authFingerprint !== '' && isset($_SESSION['plan_auth']) && hash_equals($authFingerprint, $_SESSION['plan_auth']);
?><!doctype html>
<html lang="da">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow">
    <title>Praktikplan · DUF</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&family=Nova+Flat&family=Outfit:wght@400&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="plan.css">
    <script>window.PLAN_SESSION = <?= json_encode(['loggedIn' => $loggedIn, 'csrf' => $_SESSION['csrf']], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;</script>
    <script src="auth.js" defer></script>
    <?php if ($loggedIn): ?>
    <script>
    <?php
    // Startopgaverne leveres kun i den indloggede HTML. .htaccess afviser direkte adgang til seed-filen.
    $seedSource = file_get_contents(__DIR__ . '/opgaver.js');
    if ($seedSource !== false && preg_match('/window\.PRAKTIKPLAN\s*=\s*(\{.*\});\s*$/s', $seedSource, $seedMatch)) {
        echo 'window.PRAKTIKPLAN = ' . $seedMatch[1] . ';';
    } else {
        echo 'window.PRAKTIKPLAN = null;';
    }
    ?>
    </script>
    <script src="plan.js" defer></script>
    <?php endif; ?>
</head>
<body>
<?php if (!$loggedIn): ?>
    <main class="login-side">
        <form class="login-kort" id="login-form">
            <h1 class="plan-titel">Praktikplan</h1>
            <p>Log ind med teamets fælles kodeord.</p>
            <label for="login-password">Kodeord</label>
            <input id="login-password" name="password" type="password" autocomplete="current-password" required>
            <button class="prim-knap" type="submit">Log ind</button>
            <p class="besked" id="login-besked" role="alert"></p>
        </form>
    </main>
<?php else: ?>
    <header class="plan-top">
        <div class="plan-top-linje"><div><h1 class="plan-titel">Praktikplan</h1><p class="plan-periode">4. januar – 28. marts 2027</p></div><button type="button" class="sekundaer-knap" id="log-ud">Log ud</button></div>
        <div class="personer" id="personer" aria-label="Vis opgaver for"></div>
    </header>
    <main>
        <section class="admin-panel" aria-label="Rediger opgaver">
            <button type="button" class="prim-knap" id="ny-opgave">Ny opgave</button>
            <button type="button" class="sekundaer-knap" id="download-opgaver">Download alle</button>
            <span class="besked" id="admin-besked" role="status"></span>
        </section>
        <section class="uge" aria-labelledby="uge-label">
            <div class="uge-nav"><button type="button" class="nav-knap" id="forrige" aria-label="Forrige uge">&larr;</button><h2 class="uge-label" id="uge-label"></h2><button type="button" class="nav-knap" id="naeste" aria-label="Næste uge">&rarr;</button></div>
            <button type="button" class="link-knap" id="denne-uge">Gå til denne uge</button>
            <div class="dage" id="dage"></div>
        </section>
        <section class="todo" aria-labelledby="todo-titel">
            <h2 class="sektion-titel" id="todo-titel">To-do uden dag</h2><div class="todo-liste" id="todo-liste"></div>
            <details class="faerdige" id="faerdige"><summary id="faerdige-titel">Færdige</summary><div class="todo-liste" id="faerdige-liste"></div></details>
        </section>
    </main>
    <dialog class="detaljer" id="detaljer" aria-labelledby="detaljer-titel"><div class="detaljer-indhold"><h2 class="detaljer-titel" id="detaljer-titel"></h2><dl class="detaljer-fakta" id="detaljer-fakta"></dl><p class="detaljer-note" id="detaljer-note"></p><ul class="detaljer-links" id="detaljer-links"></ul><div class="detaljer-handlinger"><button type="button" class="sekundaer-knap" id="ret-opgave">Ret</button><button type="button" class="slet-knap" id="slet-opgave">Slet</button><button type="button" class="luk-knap" id="luk">Luk</button></div></div></dialog>
    <dialog class="opgave-form-dialog" id="opgave-form-dialog"><form class="opgave-form" id="opgave-form"><h2 id="opgave-form-titel">Ny opgave</h2><label>Titel <input name="titel" maxlength="240" required></label><label>Ansvarlig <select name="ejere" multiple required><option value="marcus">Marcus</option><option value="sophia">Sophia</option><option value="heidi">Heidi</option><option value="alle">Fælles</option></select><small>Hold Ctrl/Cmd nede for at vælge flere.</small></label><label>Dato <input name="dato" type="date"></label><label>Tid <input name="tid" type="time"></label><label>Deadline <input name="deadline" type="date"></label><label>Status <select name="status"><option value="ikke-startet">Ikke startet</option><option value="i-gang">I gang</option><option value="faerdig">Færdig</option></select></label><label>Hænger sammen med <select name="relateret" id="relateret"><option value="">Ingen opgave valgt</option></select></label><label>Note <textarea name="note" rows="5"></textarea></label><fieldset><legend>Links (ét pr. linje: tekst | https://adresse)</legend><textarea name="links" rows="3" placeholder="Projektmappe | https://..."></textarea></fieldset><p class="besked" id="form-besked" role="alert"></p><div class="form-handlinger"><button class="prim-knap" type="submit">Gem opgave</button><button class="sekundaer-knap" type="button" id="annuller-form">Annuller</button></div></form></dialog>
<?php endif; ?>
</body></html>
