// What the fox says, as a code reviewer: short, kind, in easy English. It jokes about
// itself, never about the person.
export const APPROVED = [
  "Approved. I'd sign it with my paw.",
  'Looks good to me. Ship it.',
  "No comments. That's rare for me.",
  'Approved. My tail agrees.',
  'Clean. I read it twice, for fun.',
  'Merged. Time for a snack.',
]
export const CHANGES = [
  'One small change and we can merge.',
  'Close. I wrote it like that too, once.',
  'Changes requested. Small ones.',
  "Almost. My first try was worse, and I'm a fox.",
  'Good try. Here is my suggestion.',
  'I left one comment. Just one.',
]
export const SHOWN = ['No rush. Here is how I would write it.', "Shown, not counted. I didn't see anything.", 'Good question. I had to look it up too.']
export const LESSON = ["Read it out loud. I won't tell.", 'A short one, before your next commit.', 'I keep this one in my den.', 'This one shows up in real reviews.']

// Drawing is pure: the same lesson always gets the same remark.
export const remark = (list: string[], id: string): string => list[[...id].reduce((sum, c) => sum + c.charCodeAt(0), 0) % list.length] ?? ''
