# Gen Z & The Viral Y2K

## Project Overview
This project is a web-based interactive experience exploring **why early 2000s (Y2K) fashion has re-emerged** in modern culture. It forms part of a digital research presentation for the topic *“Fashion Through Time: The Y2K Revival.”*  

The website simulates a **retro 2000s desktop computer**, where users can click on virtual folders to open pop-up windows containing key insights into the Y2K fashion phenomenon. The aesthetic links directly to the theme of digital nostalgia and early technology influences on fashion and culture.

## Purpose and Concept
The project’s purpose is to combine academic research with creative digital storytelling.  
It answers the research question:

> *“Why has Y2K fashion returned, and what makes it popular among Gen Z audiences?”*

The interface design reinforces this question by using nostalgic interaction patterns mimicking early computer environments to symbolise how digital culture recycles trends from the past.

## Technical Features

### HTML
- Semantic layout (header, main, footer)
- Structural elements for “monitor”, “screen”, and “folders”
- Pop-up window system for displaying information dynamically

### CSS
- Retro 2000s aesthetic (gradient blue desktop, monitor frame, pixel-style fonts)
- Hover animations and scaling effects for interactive feedback
- Flexible layout that centres the computer and keeps the screen proportionate
- Uses layering to simulate a CRT-style display

### JavaScript
The JavaScript file demonstrates **key programming fundamentals** from the 11055 unit such as loops, arrays, conditionals, objects, and strings.
- **Arrays & Objects**:`folders[]` stores folder data (title, icon, content)
- **Functions**: `loadDesktop()`, `openPopup()`, `closePopup()`, `logFolders()`
- **Loops**: `for` loop dynamically creates folder icons
- **Conditionals**: Checks if clicked folder exists before showing content
- **String Methods**: `.toUpperCase()` used for popup titles and logging
- **DOM Manipulation**: `createElement()`, `appendChild()`, `addEventListener()` dynamically build UI

These techniques ensure the project is more than a class project, it’s a functioning interactive prototype demonstrating logical thinking, user interaction, and dynamic data handling.
