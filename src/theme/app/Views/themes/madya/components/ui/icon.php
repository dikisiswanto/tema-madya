<?php
$name = trim((string) ($name ?? 'graduation-cap'));
$class = trim((string) ($class ?? 'theme-icon'));
$color = trim((string) ($color ?? ''));

// Sekolahku CMS stores several configurable icons as Font Awesome class values
// (e.g. "fas fa-futbol"), while older/default settings may contain a single
// name (e.g. "graduation-cap"). Keep both contracts valid.
$isFontAwesome = preg_match('/^(?:(?:fa|fas|far|fab|fal|fat|fad)\s+fa-[a-z0-9-]+(?:\s+fa-[a-z0-9-]+)*|fa-(?:solid|regular|brands)\s+fa-[a-z0-9-]+(?:\s+fa-[a-z0-9-]+)*|fa-[a-z0-9-]+)$/i', $name) === 1;
$style = preg_match('/^#[0-9a-f]{6}$/i', $color) === 1 ? ' style="color:' . esc($color) . '"' : '';

$fontAwesomeAliases = [
    'arrow-left' => 'fas fa-arrow-left',
    'arrow-right' => 'fas fa-arrow-right',
    'arrow-up-right' => 'fas fa-arrow-up-right',
    'bell-ring' => 'fas fa-bell',
    'book-open' => 'fas fa-book-open',
    'calendar-days' => 'fas fa-calendar-days',
    'chevron-down' => 'fas fa-chevron-down',
    'chevron-left' => 'fas fa-chevron-left',
    'chevron-right' => 'fas fa-chevron-right',
    'circle-help' => 'fas fa-circle-question',
    'clock-3' => 'fas fa-clock',
    'download' => 'fas fa-download',
    'file-text' => 'fas fa-file-lines',
    'graduation-cap' => 'fas fa-graduation-cap',
    'image' => 'fas fa-image',
    'landmark' => 'fas fa-landmark',
    'mail' => 'fas fa-envelope',
    'mail-open' => 'fas fa-envelope-open',
    'map-pin' => 'fas fa-location-dot',
    'menu' => 'fas fa-bars',
    'megaphone' => 'fas fa-bullhorn',
    'message-circle' => 'fas fa-comment',
    'messages-square' => 'fas fa-comments',
    'plus' => 'fas fa-plus',
    'search' => 'fas fa-search',
    'send' => 'fas fa-paper-plane',
    'sparkles' => 'fas fa-sparkles',
    'star' => 'fas fa-star',
    'target' => 'fas fa-bullseye',
    'trophy' => 'fas fa-trophy',
    'user' => 'fas fa-user',
    'user-plus' => 'fas fa-user-plus',
    'users' => 'fas fa-users',
    'eye' => 'fas fa-eye',
    'x' => 'fas fa-xmark',
    'phone' => 'fas fa-phone',
    'play-circle' => 'fas fa-circle-play',
    'newspaper' => 'fas fa-newspaper',
    'link' => 'fas fa-link',
    'file' => 'fas fa-file',
    'files' => 'fas fa-files',
    'quote-left' => 'fas fa-quote-left',
    'user-graduate' => 'fas fa-user-graduate',
    'running' => 'fas fa-person-running',
    'globe' => 'fas fa-globe',
    'music' => 'fas fa-music',
    'palette' => 'fas fa-palette',
    'medal' => 'fas fa-medal',
    'award' => 'fas fa-award',
];
if (!$isFontAwesome && isset($fontAwesomeAliases[$name])) {
    $isFontAwesome = true;
    $name = $fontAwesomeAliases[$name];
}

if ($isFontAwesome) {
    $fontAwesomeName = $name;
    // CMS settings sometimes save only "fa-school". Font Awesome expects a
    // style prefix as well; default to the solid set used by Sekolahku.
    if (preg_match('/^fa-[a-z0-9-]+$/i', $fontAwesomeName) === 1) {
        $fontAwesomeName = 'fas ' . $fontAwesomeName;
    }
    $safeClass = preg_replace('/[^a-zA-Z0-9_ -]/', '', $fontAwesomeName);
    echo '<i class="' . esc(trim($safeClass . ' ' . $class)) . '" aria-hidden="true"' . $style . '></i>';
    return;
}
?>
<i class="<?= esc($class) ?>" data-lucide="<?= esc($name) ?>" aria-hidden="true"<?= $style ?>></i>
