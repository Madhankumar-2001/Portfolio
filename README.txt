HOW TO USE YOUR PORTFOLIO

FILES
  content.js        all your text - THE ONLY FILE YOU EDIT
  index.html        Home page (double-click to open the site)
  experience.html, projects.html, certifications.html, contact.html
  style.css         colours and layout
  app.js            builds the pages (leave as it is)
  images/           put your photo here as about-image.jpg

TEST ON YOUR COMPUTER
  1. Unzip the folder (right-click > Extract All).
  2. Double-click index.html. It opens in your browser.
  3. Right-click content.js > Open with > Notepad (or VS Code).
  4. Change something, save, then refresh the browser (F5).
  Icons need an internet connection.

ADD A CERTIFICATE
  In content.js, find "certificates". Paste this as a new line just
  above the "]," that closes that list:

  { title: "Course name", by: "Issuer", date: "Jan 2027", link: "https://..." },

  No link? Use  link: ""
  Jobs, education, projects and skills work the same way.

PUT IT ONLINE (once)
  1. On github.com create a new repository, for example "portfolio".
  2. Add file > Upload files. Drag in everything INSIDE the folder, then Commit.
  3. On vercel.com: Add New > Project > choose that repository > Deploy.
  4. Vercel gives you the link to share.

EDIT LATER FROM ANY BROWSER
  1. Open the repository on github.com and click content.js.
  2. Click the pencil icon, make your change, click Commit changes.
  3. Vercel updates the live site automatically, usually within a minute or two.
  Only people with access to your GitHub account can edit. Visitors only view.

IF THE PAGE SHOWS A content.js ERROR
  You probably missed a quote " or a comma. Undo your last change and try again.
