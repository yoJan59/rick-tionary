# Rick-tionary Trivia Game

A family trivia webapp based on "Piccoli's New Collegiate Rick-tionary" - a collection of family slang, phrases, and inside jokes created for Rick's 70th birthday.

## Quick Start

Just open `index.html` in any browser. No build step or server required.

```bash
open index.html
```

## Features

- **Solo Mode**: Test your Rick-tionary knowledge, get scored and roasted
- **Multiplayer Mode**: 2+ players take turns, track scores, crown a winner
- **41 terms** extracted from the original PDF
- **Italian-American humor** throughout (Rick-tionary phrases, Italian expressions)
- **Animated loading screens** with twirling pasta and dancing mustaches
- **Music player** for Dean Martin / Louis Prima vibes
- **Large, accessible UI** designed for older users

### Fun Extras
- **Custom cursors**: Italian pinched fingers 🤌 for browsing, pointing finger 👆 for clicking
- **Italian tricolor confetti**: Red/white/green confetti on correct answers and results
- **Konami code easter egg**: Enter ↑↑↓↓←→←→BA for a surprise!
- **Idle nag timer**: Wait too long and Rick will yell "I'm ready to pass out over here!"

## File Structure

```
Rick-tionary/
├── index.html          # Main game page (all screens in one file)
├── README.md           # This file
├── Rick-tionary.pdf    # Original PDF source
├── css/
│   └── styles.css      # All styling, animations, responsive design
└── js/
    ├── data.js         # Rick-tionary terms database (41 entries)
    ├── game.js         # Game logic (RickTionaryGame class)
    └── ui.js           # UI controller (UIController class)
```

## How It Works

### Game Flow
1. **Start Screen** → Choose Solo or Multiplayer
2. **Player Setup** (Multiplayer only) → Add player names
3. **Loading Screen** → Animated pasta/mustache transition
4. **Game Screen** → Show definition, pick from 4 terms
5. **Feedback** → Correct/incorrect with Rick-tionary phrases
6. **Results Screen** → Final scores with Italian commentary

### Key Classes

**`RickTionaryGame`** (game.js)
- `startGame(mode, players)` - Initialize new game
- `getCurrentQuestion()` - Get current question data
- `submitAnswer(index)` - Check answer, update score
- `nextQuestion()` - Advance to next question
- `getResults()` - Get final scores and winner

**`UIController`** (ui.js)
- Handles all DOM manipulation and screen transitions
- Manages music player
- Contains all humor/message arrays

### Data Structure

Each term in `data.js`:
```javascript
{
  term: "Chooch",
  definition: "Stupid or idiotic person; any date brought home by one of his daughters",
  pronunciation: "chooch"  // optional
}
```

## Customization

### Add/Edit Terms
Edit `js/data.js` - add objects to the `rickTionary` array.

### Change Number of Questions
In `js/game.js`, modify `this.questionsPerRound = 10;`

### Modify Humor/Messages
In `js/ui.js`, find these arrays:
- `getRandomLoadingMessage()` - Loading screen messages
- `getCorrectMessage()` - Correct answer celebrations
- `getIncorrectMessage()` - Wrong answer roasts
- `getWinnerComment()` - Multiplayer winner comments
- `getSoloComment()` - Solo score commentary

### Change Colors
In `css/styles.css`, modify the CSS variables at the top:
```css
:root {
  --rust-primary: #8B3A00;
  --italian-green: #009246;
  --italian-red: #CE2B37;
  /* etc. */
}
```

### Add Real Music
Replace the placeholder audio sources in `index.html`:
```html
<audio id="dean-audio" loop>
  <source src="path/to/dean-martin.mp3" type="audio/mpeg">
</audio>
```

## Browser Support

Works in all modern browsers. Tested on:
- Chrome, Safari, Firefox, Edge
- Mobile Safari (iOS), Chrome (Android)

## Future Ideas

- Add images from the PDF for certain terms
- Timed mode with bonus points for speed
- Sound effects for correct/incorrect
- High score persistence (localStorage)
- More question types (term → definition)
- Print scorecards feature
