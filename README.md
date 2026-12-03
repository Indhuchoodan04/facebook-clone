# Facebook Homepage Clone + Dark Mode

Trackpi Internship technical round: recreate the Facebook homepage with at least 5 posts and a persistent dark mode toggle, using only HTML, CSS and JavaScript.

## How to run
No build step. Open `index.html` in a browser, or serve the folder:
```
python -m http.server 8000
```
then visit http://localhost:8000.

## Features
- Facebook-style layout: sticky top bar with centre nav tabs, left shortcuts, centre feed, right sidebar (sponsored, birthdays, contacts)
- Stories row and a "What's on your mind" composer (press Enter to publish a new post)
- 6 posts, each with user name, timestamp, text and optional image, plus Like / Comment / Share buttons
- Like toggles the count, Comment opens a thread where you can add comments, Share increments the share count
- Dark mode toggle in the header, saved across reloads
- Responsive: sidebars collapse on tablet and mobile

## Approach
- **Theming:** all colours are CSS custom properties on `:root`, overridden under `[data-theme="dark"]`. Components only read the variables, so switching theme is one attribute change on `<html>`.
- **Persistence:** the choice is saved in `localStorage`. A small inline script in `<head>` applies it before first paint to avoid a white flash; with no saved choice it follows the OS `prefers-color-scheme`.
- **Posts:** rendered from a JS array into the DOM, with delegated event listeners on the feed for like, comment and share.
- **Safety:** user-typed text is escaped before insertion so comments and posts cannot inject HTML.
- **Images:** CSS gradients and emoji are used instead of photos so the project is fully self-contained.

## Challenges
- Avoiding the flash of the light theme on reload.
- Keeping counts consistent when toggling likes and adding comments.
- Getting dark-mode colours close to Facebook's while keeping text contrast readable.

## Tech
HTML5, CSS3, vanilla JavaScript. No frameworks, libraries or preprocessors.
