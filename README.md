# Priority Dispatch/IAED homework assignment
I started this project by building out a mindmap of notes from reading the project assignment.  
Then I exported the mindmap to MarkDown format to include in the project, but that format was 
not pretty to look at.  What you see now is a revision to make things more clear.

## Requirements
## Frontend
* Remember error handling
* No styling libraries

### Landing page
* List of pokemon
  * Thumbnail
    * progressive image loading - fetch images after pokemon list is loaded
  * name
  * Link to profile page
* Search box
* bonus features (if I can get to them)
   * hover tooltip to show more details
   * Infinite scrolling
     * Start with expected 60
     * set scrollbar to be aware of max count
     * dynamically load displayed window based on scroll position
   * show card as popup instead of as an extra page

### Profile page
* Larger picture
* Pokemon details
  * name
  * height
  * weight
  * abilities
    * comma-delimited string
    * title case
* Back button
* bonus features
  * tooltip to describe the feature
  * link to popup card with more feature details
  * reduce network traffic
  * filter properties returned for individual pokemon requests

### Components
* Line item
* PokeCard

## backend
* fetch service
  * https://pokeapi.co/
* Bonus features
  * Cache-first fetch

## Tooling
* Vue3
https://nuxt.com/docs/getting-started/introduction
* Typescript

## Rules of Engagement
* 12 (working) hours - timebox my efforts as a goal
* Github - use git for tracking work and Github to share when finished
* Regular PRs - to track work
* MVP and build from there - remember: Make it work, then make it pretty
* AI only as quick reference - write my own code.

## Concerns
* Learning curve
  * PokeAPI
  * TypeScript
  * Vue3

# Known (expected) research
* routing
* Vue3 basics
* PokeAPI structures

# Work Log
I used this section to track/journal my work as I went along.

## 2026-02-(Feb)-23
### 10:00 - 10:30 am
* Built out mindmap for project plan

### 4:45 pm
* initializing project

### 5:00 pm
* audit fix finished, beginning development

### 6:30
* server-side API v1 for fetching is working

### 8:45
Added search as API v2.0 using graphql

At this point, 4 of my 12 hours are used.  I have 8 hours left.

### 9:00
Break for dinner

## 2026-07-(Feb)-24
### 4:45 PM
Back at it... working on the list UI, starting with fetch behavior

### 5:30 PM
Got data coming back.  Had to defer poke-service until later.  If I resurrect it, it'll be as a composable.
I'm not a fan of the magic string; I'd rather segregate the data provider.  My javascript approach to dependency injection.

### 5:45 pm
Decided that having line-item as a component was more complicated than it needs to be.

### 6:15 pm
Started styling the primary list

### 7:20 pm
Showing thumbnails and showing names.  Looks ugly, but that can wait.

Remaining goals before MVP:
* add the per-pokemon page
* bind search input to trigger reload

### 7:45 pm
Done for the day; first thing tomorrow is refactor app.vue a bit to wrap components

Time for the day: 3 hours
Total Time: 7.25 hours.
Remaining in self-imposed timebox is 4.75 hours.

## 2026-02-(Feb)-25
### 4:15 PM
Refactoring for routing

### 6:30 PM
Minimum Viable Project completed.  I had other comments but lost them in a rollback.

I didn't keep this log as I went, but the commit history gives a feel for the progress.

Time for the day 2.25 hours

Total time to MVP: 9.25 hours

I have 2.75 hours to make it pretty.

### 8:00 pm
Looking pretty good overall.  Time to publish to git and send it in!

Total Time taken: 
    4.5 
(+) 3
(+) 3.75
-----
11.25 hours of development time.
