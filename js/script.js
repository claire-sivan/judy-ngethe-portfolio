/* ============================================================
   JUDY NGETHE PROFESSIONAL PORTFOLIO
   JAVASCRIPT FILE

   PURPOSE:
   1. Make the mobile navigation menu open and close.
   2. Automatically close the menu when someone clicks a link.
   3. Automatically update the copyright year in the footer.

   This file adds small interactive features to the website.
   ============================================================ */

/* ============================================================
   PART 1: FIND THE HTML ELEMENTS
   ============================================================ */

// document represents the entire HTML page.
//
// querySelector() tells JavaScript to look for an HTML element
// using its CSS class name.
//
// The dot (.) means we are searching for a CLASS.
//
// Here we are looking for the mobile menu button.
// In our HTML, it looks something like this:
//
// <button class="menu-toggle">Menu</button>

const menuButton = document.querySelector(".menu-toggle");

// Now we look for the navigation section.
//
// This is the area containing links such as:
// About
// Experience
// Skills
// Projects
// Education
// Contact
//
// The navigation has the class name "nav-links".

const navigation = document.querySelector(".nav-links");

/* ============================================================
   PART 2: MAKE THE MOBILE MENU OPEN AND CLOSE
   ============================================================ */

// addEventListener() tells JavaScript to WAIT for an action.
//
// In this case, the action we are waiting for is a CLICK.
//
// When someone clicks the mobile menu button,
// JavaScript will run the instructions inside the curly braces.
//
// The () => is called an arrow function.
// Think of it as a small block of instructions that runs
// when the button is clicked.

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    // classList allows JavaScript to work with CSS classes.
    //
    // toggle("open") does two things:
    //
    // 1. If the navigation does NOT have the class "open",
    //    JavaScript adds it.
    //
    // 2. If the navigation ALREADY has the class "open",
    //    JavaScript removes it.
    //
    // Our CSS uses the "open" class to display the mobile menu.
    //
    // isOpen stores the result:
    // true  = menu is open.
    // false = menu is closed.

    const isOpen = navigation.classList.toggle("open");

    // setAttribute() changes an HTML attribute.
    //
    // aria-expanded helps screen readers understand
    // whether the menu is open or closed.
    //
    // String() changes the Boolean value into text.
    //
    // For example:
    // true becomes "true".
    // false becomes "false".

    menuButton.setAttribute("aria-expanded", String(isOpen));

    // We also change the accessible name of the button.
    //
    // If the menu is OPEN, the label becomes:
    // "Close navigation"
    //
    // If the menu is CLOSED, the label becomes:
    // "Open navigation"
    //
    // The ? and : symbols are part of a ternary operator.
    // It is a short way of making a decision in JavaScript.

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation",
    );
  });
}

/* ============================================================
   PART 3: CLOSE THE MENU WHEN A LINK IS CLICKED
   ============================================================ */

// querySelectorAll() searches for ALL matching HTML elements.
//
// Remember the difference:
//
// querySelector()    = finds the first matching element.
// querySelectorAll() = finds all matching elements.
//
// Here we want to find every link (a) inside our navigation.
//
// forEach() goes through the links ONE BY ONE.
//
// The word "link" represents the individual link being checked.

if (navigation && menuButton) {
  navigation.querySelectorAll("a").forEach((link) => {
    // We tell JavaScript to listen for a CLICK
    // on each navigation link.
    //
    // For example, when someone clicks "About",
    // the instructions below will run.

    link.addEventListener("click", () => {
      // Remove the CSS class called "open".
      //
      // Our CSS displays the mobile menu when this
      // class is present.
      //
      // Removing it closes the mobile menu.

      navigation.classList.remove("open");

      // Update aria-expanded to false.
      //
      // This tells screen readers that the menu
      // is no longer expanded or visible.

      menuButton.setAttribute("aria-expanded", "false");

      // Change the button label back to
      // "Open navigation".
      //
      // We do this because the menu has now closed.

      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

/* ============================================================
   PART 4: AUTOMATICALLY UPDATE THE COPYRIGHT YEAR
   ============================================================ */

// First, find the HTML element with the ID "year".
//
// Notice that we use # instead of a dot.
//
// Why?
//
// A dot (.) is used to find a CLASS.
// A hash (#) is used to find an ID.
//
// Our HTML footer should contain something like:
//
// <span id="year"></span>
//
// JavaScript will place the current year inside this element.

const footerYear = document.querySelector("#year");

// Check whether the year element actually exists.
//
// This prevents JavaScript from producing an error
// if the footer element is missing from the HTML page.

if (footerYear) {
  // new Date() asks the computer for the current date and time.
  //
  // getFullYear() extracts only the year.
  //
  // For example, if the current year is 2026,
  // getFullYear() returns 2026.
  //
  // textContent places that year inside the HTML element.
  //
  // This means we do not have to manually change
  // the copyright year every January.

  footerYear.textContent = new Date().getFullYear();
}

/* ============================================================
   PART 5: END OF JAVASCRIPT FILE
   ============================================================ */

// Congratulations!
// Your portfolio now has:
//
// 1. A working mobile navigation button.
// 2. A menu that opens and closes when clicked.
// 3. Navigation links that automatically close the menu.
// 4. Accessibility labels for the mobile menu.
// 5. An automatically updating copyright year.
//
// This JavaScript works together with your HTML and CSS.
//
// HTML     = Provides the website structure.
// CSS      = Controls the appearance and design.
// JavaScript = Adds interaction and functionality.

/* ============================================================
   END OF JUDY NGETHE PORTFOLIO JAVASCRIPT
   ============================================================ */
