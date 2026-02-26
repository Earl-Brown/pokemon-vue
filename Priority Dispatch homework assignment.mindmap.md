 Priority Dispatch/IAED homework assignment

# Requirements

## Frontend

### error handling


### Landing page

#### List of pokemon


##### Thumbnail
###### progressive image loading - fetch images after pokemon list is loaded

##### name

##### Link to profile page
 (see:Profile page)
##### bonus features

###### hover tooltip to show more details

###### Infinite scrolling
* Start with expected 60
* set scrollbar to be aware of max count
* dynamically load displayed window based on scroll position

###### show card as popup instead of as an extra page

#### Search box

### Profile page

#### Larger picture

#### Pokemon details

##### name

##### height

##### weight

##### abilities

###### comma-delimited string

###### title case

###### bonus features

* tooltip to describe the feature
* link to popup card with more feature details
* reduce network traffic
  * filter properties returned for individual pokemon requests

##### Bonus features

#### Back button

### No styling libraries

### Components

#### Line item

#### PokeCard

## backend

### fetch service

#### https://pokeapi.co/

#### Bonus features

##### Cache-first fetch

# Tooling

## Vue3

### https://nuxt.com/docs/getting-started/introduction

## Typescript

# ROE

## 12 (working) hours

## Github

## Regular PRs

## MVP and build from there

## AI only as quick reference - write my own code.

# Concerns

## Learning curve

### PokeAPI

### TypeScript

### Vue3

# Known research

## routing

## Vue3 basics

## PokeAPI structures

# Work Log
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


## 2026-02-(Feb)-25
### 6:30
Minimum Viable Project completed.  I had other comments but lost them in a rollback.
