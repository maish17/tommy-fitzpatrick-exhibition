// Get the DOM element for the box and its original dimensions
const boxH = document.querySelector("#H");
const boxHOriginalHeight = boxH.offsetHeight;
const boxHOriginalWidth = boxH.offsetWidth;

// Define background images for each stage (expansion and contraction)
const hBackgroundImage = "url('https://wallpapercave.com/wp/wp4854984.jpg')";
const oBackgroundImage = "url('https://wallpapercave.com/wp/wp14858120.webp')";
const mBackgroundImage = "url('https://wallpapercave.com/wp/wp11568218.png')";
const eBackgroundImage = "url('https://wallpapercave.com/wp/wp11361322.jpg')";

// Set stage heights (each stage is a multiple of window.innerHeight)
const stageHeights = Array.from(
  { length: 19 },
  (_, i) => (i + 1) * window.innerHeight
); // Array from 1×height to 18×height

// Monitor scroll event
window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY; // Track current scroll position

  /*** STAGE 1: Resize the div to fill the screen ***/
  if (scrollPos <= stageHeights[0]) {
    const scrollFraction = scrollPos / window.innerHeight;
    const newHeight =
      boxHOriginalHeight +
      (window.innerHeight - boxHOriginalHeight) * scrollFraction;
    const newWidth =
      boxHOriginalWidth +
      (window.innerWidth - boxHOriginalWidth) * scrollFraction;

    // Apply dimensions to the box
    boxH.style.height = `${newHeight}px`;
    boxH.style.width = `${newWidth}px`;
  }

  /*** STAGE 2: Morph the shape by moving horizontal bars ***/
  if (scrollPos > stageHeights[0] && scrollPos <= stageHeights[1]) {
    const scrollFraction = (scrollPos - stageHeights[0]) / window.innerHeight;
    const barHeightStart = 40; // Initial bar height percentage
    const barHeight = barHeightStart - scrollFraction * barHeightStart;

    // Define new clip-path
    boxH.style.clipPath = `polygon(
      0% 0%, 30% 0%, 30% ${barHeight}%, 
      70% ${barHeight}%, 70% 0%, 100% 0%, 
      100% 100%, 70% 100%, 70% ${100 - barHeight}%, 
      30% ${100 - barHeight}%, 30% 100%, 0% 100%
    )`;
  }

  /*** STAGE 3: Fade the H image to black ***/
  if (scrollPos > stageHeights[1] && scrollPos <= stageHeights[2]) {
    const scrollFraction = (scrollPos - stageHeights[1]) / window.innerHeight;

    // Apply background and opacity
    boxH.style.backgroundImage = hBackgroundImage;
    boxH.style.opacity = `${1 - scrollFraction}`;
  }

  /*** STAGE 4: Fade in the O image from black ***/
  if (scrollPos > stageHeights[2] && scrollPos <= stageHeights[3]) {
    const scrollFraction = (scrollPos - stageHeights[2]) / window.innerHeight;

    boxH.style.backgroundImage = oBackgroundImage;
    boxH.style.opacity = `${scrollFraction}`;
  }

  /*** STAGE 5: Reverse morph to adjust bars toward the center ***/
  if (scrollPos > stageHeights[3] && scrollPos <= stageHeights[4]) {
    const scrollFraction = (scrollPos - stageHeights[3]) / window.innerHeight;
    const cutoutWidth = 60 * scrollFraction; // Dynamic width
    const cutoutHeight = 60 * scrollFraction; // Dynamic height

    const cutout = document.querySelector(".cutout");
    cutout.style.width = `${cutoutWidth}%`;
    cutout.style.height = `${cutoutHeight}%`;
    cutout.style.top = "50%";
    cutout.style.left = "50%";
    cutout.style.transform = "translate(-50%, -50%)";
  }

  /*** STAGE 6: Shrink back to original size ***/
  if (scrollPos > stageHeights[4] && scrollPos <= stageHeights[5]) {
    const scrollFraction = (scrollPos - stageHeights[4]) / window.innerHeight;
    const scaleFactor = 1 - scrollFraction;

    // Shrink boxH
    const newHeight =
      boxHOriginalHeight +
      (window.innerHeight - boxHOriginalHeight) * scaleFactor;
    const newWidth =
      boxHOriginalWidth + (window.innerWidth - boxHOriginalWidth) * scaleFactor;
    boxH.style.height = `${newHeight}px`;
    boxH.style.width = `${newWidth}px`;

    // Proportional cutout size
    const cutout = document.querySelector(".cutout");
    cutout.style.width = `${newWidth * 0.6}px`;
    cutout.style.height = `${newHeight * 0.6}px`;
    cutout.style.top = "50%";
    cutout.style.left = "50%";
    cutout.style.transform = "translate(-50%, -50%)";
  }

  /*** STAGE 7: Expand boxH while keeping cutout proportional ***/
  if (scrollPos > stageHeights[5] && scrollPos <= stageHeights[6]) {
    const scrollFraction = (scrollPos - stageHeights[5]) / window.innerHeight;
    const newHeight =
      boxHOriginalHeight +
      (window.innerHeight - boxHOriginalHeight) * scrollFraction;
    const newWidth =
      boxHOriginalWidth +
      (window.innerWidth - boxHOriginalWidth) * scrollFraction;

    boxH.style.height = `${newHeight}px`;
    boxH.style.width = `${newWidth}px`;

    const cutout = document.querySelector(".cutout");
    cutout.style.width = `${newWidth * 0.6}px`;
    cutout.style.height = `${newHeight * 0.6}px`;
    cutout.style.top = "50%";
    cutout.style.left = "50%";
    cutout.style.transform = "translate(-50%, -50%)";
  }

  /*** STAGE 8: Shrink the cutout to zero ***/
  if (scrollPos > stageHeights[6] && scrollPos <= stageHeights[7]) {
    const scrollFraction = (scrollPos - stageHeights[6]) / window.innerHeight;

    const initialCutoutWidth = boxH.offsetWidth * 0.6;
    const initialCutoutHeight = boxH.offsetHeight * 0.6;

    const cutoutWidth = initialCutoutWidth * (1 - scrollFraction);
    const cutoutHeight = initialCutoutHeight * (1 - scrollFraction);

    const cutout = document.querySelector(".cutout");
    cutout.style.width = `${cutoutWidth}px`;
    cutout.style.height = `${cutoutHeight}px`;
    cutout.style.top = "50%";
    cutout.style.left = "50%";
    cutout.style.transform = "translate(-50%, -50%)";
  }

  /*** STAGE 9: Fade out M image to black ***/
  if (scrollPos > stageHeights[7] && scrollPos <= stageHeights[8]) {
    const scrollFraction = (scrollPos - stageHeights[7]) / window.innerHeight;

    boxH.style.backgroundImage = oBackgroundImage;
    boxH.style.opacity = `${1 - scrollFraction}`;
  }

  /*** STAGE 10: Fade in Image M from black ***/
  if (scrollPos > stageHeights[8] && scrollPos <= stageHeights[9]) {
    const scrollFraction = (scrollPos - stageHeights[8]) / window.innerHeight;

    boxH.style.backgroundImage = mBackgroundImage;
    boxH.style.opacity = `${scrollFraction}`;
  }

  // STAGE 11: Reverse morph (contract to center)
  if (scrollPos > stageHeights[9] && scrollPos <= stageHeights[10]) {
    const scrollFractionStage11 =
      (scrollPos - stageHeights[9]) / window.innerHeight;

    const barHeightStart = 100; // Bars initially cover the full height
    const barHeightEnd = 20; // Bars stop 20% from the top

    // Calculate current bar height
    const barHeight =
      barHeightStart - scrollFractionStage11 * (barHeightStart - barHeightEnd);

    // Correctly define the clipPath for two vertical bars
    boxH.style.clipPath = `polygon(
        0% 100%,
        0% 0%,
        100% 0%,
        100% 100%,
        80% 100%,
        80% ${barHeight}%,
        60% ${barHeight}%,
        60% 100%,
        40% 100%,
        40% ${barHeight}%,
        20% ${barHeight}%,
        20% 100%)`;
  }
  // STAGE 12: Reverse expand back to original size
  if (scrollPos > stageHeights[10] && scrollPos <= stageHeights[11]) {
    // Scroll fraction from the start of this stage to the end
    const scrollFractionStage12 =
      (scrollPos - stageHeights[10]) / window.innerHeight;

    // Calculate shrinkage factor: start at 0 (fully expanded) and shrink to 1 (original size)
    const scaleFactor = 1 - scrollFractionStage12;

    // Calculate the new height and width to shrink to the original size
    const newHeight =
      boxHOriginalHeight +
      (window.innerHeight - boxHOriginalHeight) * scaleFactor;
    const newWidth =
      boxHOriginalWidth + (window.innerWidth - boxHOriginalWidth) * scaleFactor;

    // Apply the new size (shrinking towards the original)
    boxH.style.height = `${newHeight}px`;
    boxH.style.width = `${newWidth}px`;
  }

  // STAGE 13: Resize to new size for set 3
  if (scrollPos > stageHeights[11] && scrollPos <= stageHeights[12]) {
    const scrollFractionStage13 =
      (scrollPos - stageHeights[11]) / window.innerHeight;
    const newHeight =
      boxHOriginalHeight +
      (window.innerHeight - boxHOriginalHeight) * scrollFractionStage13;
    const newWidth =
      boxHOriginalWidth +
      (window.innerWidth - boxHOriginalWidth) * scrollFractionStage13;
    boxH.style.height = `${newHeight}px`;
    boxH.style.width = `${newWidth}px`;
  }

  // STAGE 14: New morph (same logic for boxH)
  if (scrollPos > stageHeights[12] && scrollPos <= stageHeights[13]) {
    const scrollFractionStage14 =
      (scrollPos - stageHeights[12]) / window.innerHeight;

    const barHeightStart = 20; // Bars start 20% from the top
    const barHeightEnd = 100; // Bars end at 100% (bottom)

    // Calculate current bar height in reverse
    const barHeight =
      barHeightStart + scrollFractionStage14 * (barHeightEnd - barHeightStart);

    // ClipPath for reversing the two-bar morph
    boxH.style.clipPath = `polygon(
          0% 100%,
          0% 0%,
          100% 0%,
          100% 100%,
          80% 100%,
          80% ${barHeight}%,
          60% ${barHeight}%,
          60% 100%,
          40% 100%,
          40% ${barHeight}%,
          20% ${barHeight}%,
          20% 100%)`;
  }

  // STAGE 15: Fade to black image M
  if (scrollPos > stageHeights[13] && scrollPos <= stageHeights[14]) {
    boxH.style.backgroundImage = mBackgroundImage;
    const scrollFractionStage15 =
      (scrollPos - stageHeights[13]) / window.innerHeight;
    boxH.style.opacity = `${1 - scrollFractionStage15}`; // Fade out original image
  }

  // STAGE 16: Fade in new image E
  if (scrollPos > stageHeights[14] && scrollPos <= stageHeights[15]) {
    boxH.style.backgroundImage = eBackgroundImage;
    const scrollFractionStage16 =
      (scrollPos - stageHeights[14]) / window.innerHeight;
    boxH.style.opacity = `${scrollFractionStage16}`; // Fade in new image
  }

  // STAGE 17: Reverse morph (bring bars back)
  if (scrollPos > stageHeights[15] && scrollPos <= stageHeights[16]) {
    const scrollFractionStage17 =
      (scrollPos - stageHeights[15]) / window.innerHeight;

    const barWidthStart = 100; // Start with bars fully outside (100%)
    const barWidthEnd = 20; // Bars stop leaving 20% from the right edge

    // Calculate current bar position
    const barPosition =
      barWidthStart - scrollFractionStage17 * (barWidthStart - barWidthEnd);

    // ClipPath definition for two horizontal bars moving in from the right
    boxH.style.clipPath = `polygon(
      0% 100%,
      0% 0%,
      100% 0%,
      100% 20%,
      ${barPosition}% 20%,
      ${barPosition}% 40%,
      100% 40%,
      100% 60%,
      ${barPosition}% 60%,
      ${barPosition}% 80%,
      100% 80%,
      100% 100%)`;
  }

  // STAGE 18: Shrink to original size (like in stage 12)
  if (scrollPos > stageHeights[16] && scrollPos <= stageHeights[17]) {
    const scrollFractionStage18 =
      (scrollPos - stageHeights[16]) / window.innerHeight;
    const scaleFactor = 1 - scrollFractionStage18;
    const newHeight =
      boxHOriginalHeight +
      (window.innerHeight - boxHOriginalHeight) * scaleFactor;
    const newWidth =
      boxHOriginalWidth + (window.innerWidth - boxHOriginalWidth) * scaleFactor;
    boxH.style.height = `${newHeight}px`;
    boxH.style.width = `${newWidth}px`;
  }
});
