type Page = { // a stroke in progress
  pageId: string
  textContent: string
  drawingContent: []
  title: string
  emoji: string
  subject: string
  dateCreated: Date
  dateModified: Date
}

export default Page;
