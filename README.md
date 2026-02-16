# SET Game

This is a browser-based implementation of the card game **SET** built with HTML, CSS, and JavaScript.  
This implementation is solo variation derived from the official SET rules. The player has five minutes to find as many SETS as possible.

---

## Development Team

This game was developed for the course CSE 3901 at The Ohio State University by the following authors:

Mohamed Jama  
Jay Koduru  
Success Oguntuyi  
Kierra Smith  
Daphne Kaur  

---

## Public Repository Notice

This repository is a public mirror of the original private class repository, shared with permission from the professor and teammates for portfolio purposes.

The original work was completed as a collaborative academic group project.

---

## My Contributions (Mohamed Jama)

I contributed to the game logic, state management, and end-game experience.  
My work focused on gameplay correctness, data persistence, and user feedback.

### Gameplay Logic
- Implemented full SET validation logic using attribute comparison rules  
- Built reusable `isSet()` and `findAnySet()` logic functions  
- Integrated set detection into game interaction flow  

### Set Storage System
- Designed persistent storage for confirmed sets  
- Prevented duplicate set counting  
- Implemented unique set ID generation independent of card order  
- Enabled storage system for hint generation and scoring  

### End-Game Experience
- Replaced default alert timer with styled in-game popup  
- Implemented final score display when timer expires  
- Connected timer expiration to full board reset  
- Synced UI state with game reset flow  

### Game State Integration
- Connected set validation to board updates  
- Managed card removal and replacement after valid sets  
- Synced score tracking with UI display  
- Integrated storage system with hint system  

---

## Overview

This project implements the Set card game using object-oriented JavaScript.

The game includes:
- A dynamically generated 81-card deck
- A 5-minute countdown timer
- Score tracking 
- Hint generator
- Automatic detection to ensure at least one set exists on the board
- End-of-game popup when time runs out

---

## Demo / Screenshots

### Game Launch
![Game's appearance at launch with "Start game" button highlighted](images/image.png)

### Initial Deal (12 Cards + Timer Start)
![Game after pressing start game button](images/image-1.png)

### Selecting Cards
![Three cards selected](images/image-2.png)

### Checking a Set
![Check set button highlighted](images/image-3.png)

### Invalid Set Feedback
![Not a set popup](images/image-4.png)

### Valid Set Confirmation
![Set found popup](images/image-5.png)

### Hint System
![Hint button highlighted](images/image-6.png)

![Hint popup message](images/image-7.png)

### Reset Game
![Reset button highlighted](images/image-8.png)

### End Game Result
![Final score popup](images/image-9.png)

### Rules Section
![Rules description](images/image-10.png)

---

## Tech Stack

- HTML5 
- CSS3 
- JavaScript 

---

## Directory Structure

```bash
Team-1-Lab-1/
│
├── index.html
├── index.css
├── README.md
├── images/
│   ├── image.png
│   ├── image-1.png
│   ├── image-2.png
│   ├── image-3.png
│   ├── image-4.png
│   ├── image-5.png
│   ├── image-6.png
│   ├── image-7.png
│   ├── image-8.png
│   ├── image-9.png
│   └── image-10.png
└── js/
    ├── card.js
    ├── deck.js
    ├── timer.js
    ├── game.js
    ├── setLogic.js
    ├── setStorage.js
    └── main.js
