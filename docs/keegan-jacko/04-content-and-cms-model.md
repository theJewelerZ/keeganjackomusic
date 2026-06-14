# Content and CMS Model

## Core Content Types

### Artist Profile

Fields:

* artistName
* legalName optional
* shortBio
* mediumBio
* longBio
* hometown
* currentBase
* genreTags
* heritageStatement
* approvedPressQuote
* bookingEmail
* managementEmail
* pressEmail
* socialLinks
* streamingLinks

### Release

Fields:

* title
* slug
* type
* releaseDate
* coverArt
* description
* behindTheSong
* lyrics
* credits
* label
* producer
* songwriters
* spotifyUrl
* appleMusicUrl
* youtubeUrl
* amazonMusicUrl
* isFeatured
* seoTitle
* seoDescription

### Track

Fields:

* title
* duration
* release
* trackNumber
* lyrics
* credits
* spotifyUrl
* appleMusicUrl
* youtubeUrl

### Video

Fields:

* title
* slug
* videoType

  * official-video
  * live
  * cover
  * short
  * interview
* youtubeUrl
* thumbnail
* relatedRelease
* publishDate
* featured
* description

### Tour Date

Fields:

* title
* date
* startTime
* endTime
* venue
* city
* state
* country
* ticketUrl
* eventUrl
* image
* status

  * upcoming
  * past
  * cancelled
* region

  * Michigan
  * Florida
  * Nashville
  * Other
* notes

### Press Asset

Fields:

* title
* assetType

  * press-photo
  * logo
  * bio
  * one-sheet
  * stage-plot
  * tech-rider
  * hospitality-rider
* file
* image
* credit
* usageNotes
* approvedForDownload

### Merch Product

Fields:

* title
* slug
* description
* images
* price
* externalShopUrl
* category
* status

  * active
  * coming-soon
  * sold-out
* featured

### Fan Signup

If stored locally, fields:

* firstName
* email
* phone
* city
* state
* fanType
* source
* consentEmail
* consentSms
* createdAt

Prefer sending this to CRM rather than building custom storage unless needed.
