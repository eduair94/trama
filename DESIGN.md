---
name: Trama
world: Almanaques del Club de Grabado de Montevideo
colors:
  paper: 'light-dark(#f1f5fb, #0f1526)'
  surface: 'light-dark(#ffffff, #19223a)'
  ink: 'light-dark(#141a2e, #eef2fb)'
  link: 'light-dark(#0b45bf, #a3c4ff)'
  blue: 'light-dark(#1443ad, #1f4bb5)'
  yellow: 'light-dark(#ffc933, #f5bd2b)'
  red: 'light-dark(#a92c17, #a5301b)'
  black: 'light-dark(#141a2e, #080c18)'
typography:
  display: Rambla
  text: Atkinson Hyperlegible Next
rounded:
  mark: 0.25rem
  tick: 0.375rem
  control: 0.625rem
  card: 1rem
  sheet: 1.5rem
---

# Design

Flat ink and cut wood, after the almanacs that the Club de Grabado printed for the whole country: one field of colour
opens the page, the marks of the gouge close it, and the reading is calm in between. The values live in
`app/globals.css`; this file says what they are for.

## Colour means something

| Field  | For                                                       |
| ------ | --------------------------------------------------------- |
| yellow | help: a number to call, the way to `/ayuda`. Nothing else |
| red    | a deadline                                                |
| black  | data, research and the footer                             |
| blue   | every other opening, and whatever can be pressed          |

On a field (`Band`, `Box tone="yellow"`) links, lines and buttons take the colour of the text: the `field` utility does it.
A status always has a shape and words too.

## What can be pressed looks like it

| It is                                    | Piece                                       | Looks                                         |
| ---------------------------------------- | ------------------------------------------- | --------------------------------------------- |
| an entry with a page of its own          | `Entries` > `Entry` > `TitleLink` / `Cover` | a white sheet with a blue title and an arrow  |
| what a reader may need, on the home page | `Needs`                                     | a small sheet: a drawing, a name, four words  |
| an entry that is chosen by how it looks  | `Entry` with `entry-photo` (`CentreCard`)   | the same sheet, under a picture of 3:2        |
| a link on a line of its own              | `Inside alone`, and `strong` for the main   | a button with an arrow: across, down, out     |
| a row in a menu of links                 | `Inside way`                                | a tinted row with an arrow                    |
| a link inside a sentence                 | `Inside`, `Outside`                         | blue and underlined                           |
| the way back to where this page belongs  | `Heading trail`                             | "Inicio / Servicios" over the title           |
| to send the page, or print it            | `Share`, which `Heading` already has        | a tinted button; opens the ways to send it    |
| to hear the page                         | `Listen`, in `PageTools` (`Heading`)        | a tinted button; opens a bar at the foot      |
| to read with other letters or colours    | `ReadingButton`, in `PageTools`             | a tinted button; opens a sheet of questions   |
| the questions that narrow a list         | `Filters` (made of `Picker`)                | a box with the answer in it and a chevron     |
| views of one page                        | `Choices`                                   | buttons; the chosen one has a tick and a tint |
| something to paste in a program          | `Snippet`                                   | a sheet of text that wraps, with its copy     |
| something that is on or off              | `Button pressed`                            | a button; on, it has a tick and a tint        |
| a number to call                         | `Phone`                                     | a tinted button with a phone                  |
| a number to call now                     | `Phone strong`                              | a dark button with a phone                    |
| something to read more of, in this place | `Details`                                   | a white line with a chevron                   |
| an answer to choose                      | `tick` in a `pick`, `Radios`, `Checks`      | a box or a circle whose mark springs in       |

**A button has a background or a border**, at rest too, and its edge is in line with the text over it: without one it looks
out of line (owner, 2026-12-31). So no `-ml-*` to bring its words to the margin. Without one are only the links of a
sentence, the headings that sort a table and the lines of a list that is all links: the menu, the footer and the index.

**Buttons and rows have the same shape and one rhythm** (`.action`, `.way`): the same padding, so their words start at the same
edge. 8 px between two rows of a `WayList`; 10 px from a text to what is pressed, because its last line brings some air; 12 px
after a title, from a list to its button and between two buttons; 24 px to the next part of the page on a phone, 32 px on a wide screen. `stack` sets them, not the page, and
`e2e/pages.spec.ts` measures the rows on every page.

A `Picker` takes as many answers as the reader wants. On a phone it opens a sheet from the lower edge, where the thumb is;
on a wide screen, a panel under its button; with more than eight answers it has a box to look for one. Nothing changes
until "Ver resultados", and what is chosen stays under the questions, to take off one by one.

The text of the reader's phone can be twice as big: a word that does not fit breaks, nothing is cut.

A sheet holds one link. If it needs more things to press, it is a `Card`, which does not react as a whole.

A window that takes the whole screen (`MapWindow`) says at its foot how it is used, with the gestures of what the reader
has in the hand, fingers or mouse. "Cerrar", Esc and the back button leave it, and never the page.

## The home page

For somebody who never saw the site, on a phone and maybe worried (owner, 2026-12-29: "que si mi tía entra pueda entender").
One question, "¿Qué necesitás?", answered by eight drawings with the words people use, never those of the institutions. Before
it, what the site is in one sentence, the number to call and the buttons to hear the page or enlarge its letters; after it, the
search and the assistant, then the last news with their title and date only, the next dates of what was promised, and the
newsletter. Nothing else goes in: what is not one of those has its place in the menu. What a drawing promises must be true of
every line behind it: most psychiatrists of the list have no known place of work, and most services publish no price. No picture made for decoration: on a phone it would push
down the number and the drawings, which are what people come for.

The drawings are from [Lucide](https://lucide.dev), one component each, so only the ones in use are sent. The symbols of the wall
(`components/symbols.tsx`) stay for the subjects of the news and the share images. On an addiction, never a glass, a syringe or a
card: for somebody who is quitting, the picture is an invitation.

## Pictures

Only in `/internacion` and the pages of its centres: the building, a room, the garden, as the institution published them or
with a free licence, whose author and terms go under them (`Credits`). They lead the card from edge to edge; the position, or
that a place admits nobody new or is being rebuilt, goes over them on a light label, and never any other text. Without a picture
the drawing of a house on blue takes its place. Under the pointer a picture grows a little; with reduced motion it stays.

In the page of a centre a press opens them over the whole window (`PhotoWindow`), one after the other with a finger, the
arrows or the buttons, and closer with two fingers, a double tap or the buttons, with the same camera as the map
(`components/window.tsx`). Its description and its credit stay under it. Without JavaScript the picture leads to the large one.

## The page of a work

The answer goes on the band, before anything else. A share is a big figure with what it is of, beside a hundred dots; the dots
only repeat it. What the work adds is on a black sheet, one drawing for each kind of contribution (`Contributions`), and a
thread runs through them. What it cannot say has its own title, never small print.

What the page explains of its words is a list of two columns near its end (`Terms`), the same meaning on every page.

A chart (`WorkChart`) is there only when its bars say something faster than the text. Its title is what it shows, the line
under it says who was counted, where and when, and each bar carries its figure. What can be concluded comes after the results
and before what the study cannot say.

What several works say together has a page for each conclusion: what each one found with its link, what we conclude, why it may
be wrong and what it is good for. The conclusion is marked as ours, because nobody of them says it.

## What can be done with the research

A list that is read by its titles: one line for each action (`ActionFold`), with what to do and how firm it is, by subject
and the firmest first. Thirty whole actions one under the other were 34,000 px on a phone (2027-01-01), and nobody saw what
there was. A press opens one in its place: the steps, numbered on one line (`Numbered joined`); then, on a tint, what to be
careful with; then the works, in a fold of their own. What to be careful with opens with the steps, never in a fold apart nor
smaller than them. A link to an action opens it (`components/folds.tsx`).

The stepper is a list and not a form: it has no state, no "next" and no script, and all its steps are in sight. Firmness is
three steps of a stair, filled from one to three, always with its words: it is not a score, and no colour says it. What each
mark means is a line over the list (`FirmLegend`).

How hard a use of artificial intelligence was tested is the same stair (`StepsMark`), with its own words (`TriedMark`). Its
legend says that a full stair is a harder test, not a better result.

A study of a list is a `StudyCard` (`components/ai.tsx`): its title goes to the original, then who signs it, what it found and
its `Facts`. A card of a list on a phone shows first what tells it from the next one.

## Figures as drawings

`components/figures.tsx` has them, drawn on the server without a script. Each one says its figures in words beside it, in
both themes, and a length is never the only way to know something.

| To show                                        | Piece       |
| ---------------------------------------------- | ----------- |
| what is left each time something more is asked | `Narrowing` |
| a part of a whole, when each one is a person   | `Portion`   |
| several amounts, and a part of each one        | `Tally`     |

What goes beside them is text with an order: `Facts` (`ui.tsx`) puts a label and its answer on one line, and the answer under
the label where there is no room; `Points` (`blocks.tsx`) is a few things with a drawing each, in two columns on a wide
screen. Neither is pressed.

## What goes first

`Columns first` is what a person in trouble needs: before everything on a phone, at the top of the side column on a wide
screen. The text stops at 42rem, because a longer line is hard to read, so the side column goes along with the reader
(`.side`): a long page is never a column of text beside nothing. A page of plain text is a `TextPage`, which puts its own index
there. What is short sits beside what is long, and a side column never goes on alone: `e2e/hollow.ts` looks for the largest empty
field of each page, counting as full the way that `.side` travels, and `e2e/airy.ts` for the gaps from side to side.
`Heading symbol` puts the drawing of a subject on its band, only on a wide screen. A long list shows the first few
and says how many there are; on a phone, `Ways`, `PageIndex` and the footer fold. What stands beside something uses the variant
`beside`, not `md`: with letters of double size it waits for a wider screen.

## Type

Rambla (Martín Sommaruga, Uruguay) for titles, big numbers and the sections of the site. Atkinson Hyperlegible Next for
everything that is read: it was drawn so that no letter is taken for another. Lines of text stop at 42rem.

## The marks of the gouge

`app/cuts.svg`, one seamless tile. At the side of a field on a wide screen, along its lower edge on a phone, and in the
sheet that says a page is loading. Never behind text. At the side of a field they fade before its edges, so that none is cut.

## Movement

What is pressed answers. It gives way a little and springs back, and a wave runs from the place that was touched
(`components/wave.tsx`, for every link, button and line that opens; a link inside a sentence is left alone). An arrow
moves 3 px and a sheet rises 3 px, with a soft shadow. What shrinks keeps the place it had for the pointer: a press at its very edge counts. The menu slides, its sections come in behind it and its three lines cross into an X. A line
that opens grows to the height of what it holds. `components/navigating.tsx` tells that a page is on its way: a yellow
line at once, a sheet after 0.6 s.

Under the pointer there is shade, never a line: a sheet takes `--shadow-sheet` and a breath of blue, a button (`lifts`)
darkens and takes `--shadow-button`. Underlined is only a link inside a sentence, and every link for whoever asked for it in
"Leer mejor" or has the high contrast of the system.

A page comes in with its title, its words and its first column, one after the other (`enters`, only CSS, so nobody waits for a
script). What is further down comes up when the reader gets there (`Revealing`, with Motion); until then nobody touches it, so
it prints, is found and is read whole. What `Moving` already brings in carries `data-moves` and is left alone.

The place of the page never travels: a new page, an `#anchor` and the way back are at their place at once, and back is
where the reader was (owner, 2026-12-31: to see it slide makes people dizzy). The folds that were open are open again
(`components/folds.tsx`): closed, there was another text at that height. `e2e/scroll.spec.ts` looks at it.

The wave is the longest, under 0.8 s. With reduced motion nothing travels: what is pressed only darkens.

## What opens over the page

`Menu` and `Sheet`, made with Base UI. The page behind goes dark and out of focus. On a phone a finger takes them away: the
menu to its side, a sheet downwards; a sheet with many answers goes over the header, never right under it. On a wide screen
with room below the header (640 px of height) a `Sheet` is a panel that grows from its button. Opened with a finger, they bring neither the keyboard nor a focus ring.

`Share` opens a sheet too; on a wide screen, with no button to grow from, it is in the middle of the page.

While a page is read aloud (`Listen`) a bar stays at the foot of the window with what a hand needs: back, stop or go on,
forward, end. The sentence that is said is marked in yellow, and the page follows it. The page keeps room under its end for
the bar. The ruler of `ReadingRuler` leaves a strip of light and never takes a press.

On a wide screen the header has three buttons (`Sections`), one for each thing a reader comes for. They share one panel,
which goes from one to the next and says in a few words what each page holds. Under 64rem the same three groups are in
`Menu`, as titles that open (`MenuGroups`): one at a time, first the one where the reader is, or the first one. Its pages go
one under the other, 44 px each and with nothing between them, and move up and down with the finger; the title of the open group stays on top meanwhile.
The titles are 48 px high and the pages begin under their words. The owner asked for room on 2026-12-28 and for less of it, at the left and between rows, on 2026-12-29: 44 px is the floor. Whoever signed in has `AccountMenu` there: go to the account, or sign out from any page. It never shows their address.
The lens is in the header from 30rem, and in `Menu` on a phone, where it leads to `/buscar`. In the header it opens `Finder`
(also Ctrl+K): a box near the top that finds while one types. The arrows choose, Enter opens, and what is chosen has the
tint of a selected thing. Whoever seems to be in danger sees a yellow strip with the phone over the results.
Nothing draws a line under the header: a shadow tells it from the page.

What is chosen and the cards of the directory come in, go out and make room for each other with Motion (`Moving`).

## The assistant

`/asistente` is a page and not a bubble over the others, and it works as the chats people already use. The box is always at
the foot of the window, with the button to send in it, and grows with what is written. What the reader wrote is on a tint, to
the right; an answer is plain text with who speaks over it and, under it, the pages it comes from and small buttons
(`Button quiet`) to copy it or ask again. Each new question goes to the top of the window with room below for its answer. The
footer waits under the first screen and leaves while they talk.

A picture is added with its button, pasted or dropped, and waits over the words with a cross to take it off; the note under the
box then asks to cover the names. In the conversation it is over the question, with a line that opens what was read in it: the
answer comes from that, so the reader can see where it went wrong.

A question can be said (`components/dictation.tsx`): the microphone is there only where the browser can write what it hears. The
first press says where the voice goes and waits for a yes. What is heard is written in the box, and the reader sends it: nothing
sends itself. A line under the box says that it listens, or what went wrong. «Escuchar», under each answer, reads it with a voice
of the device; it begins by itself only after a question that was said and with the box ticked, because somebody may be near.

Where the conversations are is said at the foot of their list. Whoever is in their account is asked once, under an answer
and never under the phones, whether they go there (`KeepInAccount`), with both answers in sight and what it means for
their health in one line; no box comes ticked. What happens with the account is a line over the box to write
(`NewsOfChats`), and never stops the talk. What cannot be brought back asks twice, with the focus on "No".

Whether Trama may read a copy (`LendChat`) is asked the same way, for that conversation only: under an answer, never under the
phones nor beside the other question. Its two buttons weigh the same, because neither is what the reader came for. After a
yes, a line at the foot of the conversation says so and carries the button to take it back; after a no, that tab does not ask
again.

While it works it says what it is doing, step by step, beside the only thing that moves. The button that asks is the one that
stops. On a phone, Enter makes a new line and sending puts the keyboard away.

Before the first question there are a line about what it is, the phone and four questions to press: all of it fits over the box
on a phone. The rest is one press away: "Historial" (a column at the side on a wide screen), "Cómo funciona" and, in the box,
who answers (`EngineChoice`). Nobody has to choose that before asking: the question gets the pages of the site and, under
them, the ways to have it answered (`EngineWanted`); once there is one, it is asked again by itself. An answer says who wrote it
when it was not Trama's model.

## A line that opens

`Details` is the only one. Its spaces are the same everywhere: 8 px between two of them, 12 px from the line to what it
opens, 16 px at the sides and below (less when it holds links that are a full row: they bring their own space), and 8 to 32 px to whatever comes next. `e2e/folds.spec.ts` measures them on the
public pages that have one.

## Limits

WCAG 2.2 AA in light and dark at 1440, 390 and 320 px; targets of 44 px; nothing scrolls sideways. Current browsers only;
help, phones and text can be read before any JavaScript arrives.
