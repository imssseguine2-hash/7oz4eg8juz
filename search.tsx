import { GoogleGenAI } from "@google/genai";

const searchResultsContainer = document.getElementById('search-results-container') as HTMLDivElement;
const searchResultsHeading = document.getElementById('search-results-heading') as HTMLHeadingElement;

// This is not ideal, but for a static site without a backend,
// we must provide the content directly in the script.
const BLOG_CONTENT = {
    'article-arcade.html': `
        Title: Arcade Game Essentials.
        Content: Arcade games are built on a simple premise: easy to learn, hard to master. This guide provides the foundational strategies to improve your skills and dominate the leaderboards by focusing on what truly matters. The goal is the high score. This requires a shift from "completing" a game to "optimizing" every action. Core Elements: Simple Controls, Rising Difficulty, Pattern Recognition. Strategies: Learn the Patterns, Master Movement, Know the Scoring, Prioritize Survival.
    `,
    'article-action.html': `
        Title: The Action Genre, Demystified.
        Content: The action genre is defined by excitement, testing a player's reflexes, timing, and strategic thinking in real-time. It emphasizes physical challenges. Universal Skills: Master Timing, Develop Situational Awareness, Know Your Moveset, Embrace Persistence. Rushing in blindly is rarely the best approach.
    `,
    'article-adventure.html': `
        Title: A Guide to Modern Adventuring.
        Content: Adventure games offer a unique escape, transporting players to richly detailed worlds filled with mystery and discovery. They challenge your wits and curiosity. The core gameplay loop revolves around exploration and puzzle-solving. Tips: Observe Everything, Experiment Freely, Think Creatively, Embrace the Journey.
    `,
    'article-shooting.html': `
        Title: Sharpen Your Aim: A Guide to Shooting Games.
        Content: Shooting games are a test of precision and strategy. Fundamentals: Aiming, Positioning (use cover), Map Awareness. Advanced Tactics: Control High Ground, Predict Movement, Reload Strategically.
    `,
    'article-girl.html': `
        Title: A Guide to Creative Gaming.
        Content: The "Girl Games" category celebrates creativity, design, and management. Popular Themes: Fashion and Dress-Up, Cooking and Management, Decorating. Tips: Experiment Boldly, Find Inspiration, Set Your Own Goals.
    `,
    'article-puzzle.html': `
        Title: How to Solve Any Puzzle.
        Content: Puzzle games are a fantastic way to keep your mind sharp. It is about problem-solving with a methodical mindset. Strategies: Understand the Rules, Break Down the Problem, Work Backwards, Take a Break.
    `,
    'article-sport.html': `
        Title: How to Win at Virtual Sports.
        Content: Success in sport games comes from a balance of practice and planning. Keys to Victory: Master the Mechanics, Understand Strategy, Play to Your Strengths. Tips: Defense is Key, Stay Composed, Learn from Losses.
    `,
    'article-horror.html': `
        Title: A Minimalist's Guide to Surviving Horror.
        Content: Horror games cast you as vulnerable. The tension comes from being underpowered. Your brain is your greatest weapon. Tips: Conserve Everything, Listen Carefully, Run or Hide (Don't Fight), Stay Calm and Logical.
    `,
    'article-board.html': `
        Title: The Art of Strategy: A Guide to Board Games.
        Content: The essence of board game strategy is foresight. Core Concepts: Board Control, Resource Management, Calculated Risks. Tips: Plan Your Opening, Analyze Your Opponent, Adapt Your Strategy, Learn from Every Game.
    `
};

const performSearch = async () => {
    if (!searchResultsContainer || !searchResultsHeading) return;

    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q');

    if (!query) {
        searchResultsHeading.textContent = "Search";
        searchResultsContainer.innerHTML = `<p>Please enter a search term in the box above.</p>`;
        return;
    }

    searchResultsHeading.textContent = `Search Results for "${query}"`;
    searchResultsContainer.innerHTML = `<p class="loading-text">Thinking...</p>`;

    const contentString = Object.entries(BLOG_CONTENT).map(([file, text]) => `--- Article from ${file} ---\n${text}`).join('\n\n');
    
    const prompt = `You are a search engine for a gaming blog called 'Gopiy Blog'.
    A user has searched for: "${query}".
    Based ONLY on the following blog content, provide a concise and helpful answer or summary.
    If the content doesn't contain a relevant answer, say "Sorry, I couldn't find any information about that topic in the blog articles."
    Do not use any information you know outside of this provided content. Format the response cleanly using paragraphs.

    --- BLOG CONTENT ---
    ${contentString}
    --- END OF BLOG CONTENT ---
    `;

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        // Simple formatting for the response
        const formattedResponse = response.text
            .trim()
            .split('\n')
            .filter(p => p) // remove empty lines
            .map(p => `<p>${p}</p>`)
            .join('');

        searchResultsContainer.innerHTML = formattedResponse;

    } catch (error) {
        console.error("Error performing search:", error);
        searchResultsContainer.innerHTML = `<p class="error-text">Sorry, something went wrong with the search. Please try again later.</p>`;
    }
};

document.addEventListener('DOMContentLoaded', performSearch);