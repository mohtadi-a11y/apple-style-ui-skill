# Markup patterns (work with `assets/apple.css`)

## Grouped list with icon tiles, values, badge, chevron
```html
<div class="group">
  <p class="group-header">Connections</p>
  <ul class="group-list has-icons">
    <li><a class="row" href="/settings?show=drive">
      <span class="row-icon blue"><!-- 18px svg, stroke=currentColor --></span>
      <span class="row-text"><span class="row-label">Google Drive</span></span>
      <span class="row-value good">Connected</span>      <!-- or .bad -->
      <span class="row-chev" aria-hidden="true"></span>   <!-- chevron ONLY if it opens a page -->
    </a></li>
    <li><a class="row" href="/settings?show=setup">
      <span class="row-icon orange">...</span>
      <span class="row-text"><span class="row-label">Finish setting up</span></span>
      <span class="row-badge">3</span><span class="row-chev"></span>
    </a></li>
  </ul>
  <p class="group-footer">One short line, only if it helps.</p>
</div>
```

## Pushed page (a settings section)
```html
<div class="settings-pane push-in">
  <a class="back-link" href="/settings">Settings</a>
  <h1>Google Drive</h1>
  <!-- groups... -->
</div>
```

## Form rows (label left, value right) and a switch
```html
<form method="post">
  <div class="group">
    <ul class="group-list">
      <li class="row field-row"><label for="name">Name</label><input id="name" name="name" value="Acme"></li>
      <li class="row field-row"><label for="when">Date</label><input id="when" type="date" name="date"></li>
      <li class="row field-row"><label for="how">Paid with</label>
        <select id="how" name="how"><option>Company card</option><option>My own money</option></select></li>
      <li class="row field-row stacked"><label for="url">Folder address</label><input id="url" name="url"></li>
      <li class="row"><span class="row-text"><span class="row-label">Keep me signed in</span></span>
        <input type="checkbox" name="remember" checked></li>
    </ul>
  </div>
  <div class="group-actions"><button class="btn primary" type="submit">Save</button></div>
</form>
```
Keep each secret/text pair in **separate forms**: browsers treat a text field next to a password field as a sign-in form and autofill it.

## Destructive and action rows
```html
<ul class="group-list">
  <li><button class="row action" type="submit">Test this key</button></li>
  <li><form method="post"><button class="row destructive center" type="submit"
        data-confirm="Remove the stored key?">Remove the stored key</button></form></li>
</ul>
```

## Segmented control (switch the view of the same list)
```html
<nav class="segmented" aria-label="Show">
  <a class="current" href="?status=">All</a><a href="?status=draft">Drafts</a><a href="?status=paid">Paid</a>
</nav>
```
For many choices (sort order etc.) use one `<select data-autosubmit>` in a field row, not a wall of chips.

## Floating tab bar + separate add button (phone), sidebar (desktop)
```html
<nav class="tabbar" aria-label="Main">           <!-- add class "no-action" if there is no add button -->
  <a class="tab current" href="/"><svg/>...<span>Home</span></a>
  <a class="tab" href="/reports">...<span>Reports</span></a>
  <a class="tab" href="/account">...<span>More</span></a>
</nav>
<a class="tab-add" href="/add" aria-label="Add">...</a>

<aside class="sidebar"><p class="side-label">Main</p>
  <a class="side-link current" href="/">...Home</a></aside>
<main class="page has-tabbar with-sidebar"> ... </main>
```
A tab is a *place*; "Add" is an *action*, so it is its own round button (HIG).

## Profile / identity card
```html
<a class="profile-card" href="/account"><span class="profile-avatar">A</span>
  <span><span class="profile-name">Acme Clinic</span><br><span class="profile-sub">owner@acme.test</span></span>
  <span class="row-chev"></span></a>
```

## Server side: a settings root + sections
- `GET /settings` -> root list; `GET /settings?show=drive` -> that section's page (validate `show` against a whitelist).
- Every POST carries a hidden `action`; map action -> section so the redirect lands back on the section's page.
- Compute expensive things (remote API calls) only when `show` is the section that needs them.
