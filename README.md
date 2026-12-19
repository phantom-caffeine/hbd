# A birthday delivery for my big sister

Open `public/index.html` directly to preview the card. All CSS, JavaScript, illustrations and fonts are inside this file. Keep the adjacent `images` folder with it.

## Personalize

- Search for `const CONFIG` in `public/index.html`. Edit the name, age, birthday, intro, photo captions, alt text, diagnoses, flip cards, wishes, letter and sign-off there.
- The logo uses the first letter of `name`. Edit `coverName` for the greeting and `salutation` for the letter and candle message.
- Replace the three JPEGs in `public/images` to change the photos. The album uses `photo4.jpg` (close-up), `photo2.jpg` (mirror selfie) and `photo3.jpg` (playful expression). Set `coverPhoto` to an album image path to choose the cover. Adjust each photo's `position` to change the crop. The lightbox shows the whole image.
- Tap the music button in the header to play or pause a music-box arrangement of Happy Birthday. The tune loops as you scroll. While music is playing, the cat purrs and blowing out the candles plays a chime. All sounds work offline.
- Pet Miss seven times or press M for a surprise.

## Hosting

For static hosting, upload the contents of `public` with the images folder.

For Node.js or Docker hosting, deploy the whole folder. To preview with Node.js 24, run `npm start` and open http://localhost:3000. The server uses the PORT environment variable and defaults to 3000.

The page celebrates her 26th birthday on 20 December. The design uses Fredoka, Pacifico, Nunito and Caveat. The fonts and licenses are embedded at the end of the HTML.
