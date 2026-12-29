# /trabajo: job offers in mental health, with an alert by mail

Owner's request (2026-12-29): a job directory for psychiatrists, psychologists and the rest of the field that gathers offers
from several sites, and lets a professional subscribe to hear of new ones. It was worth it "if people use it".

## What the sources gave

- Few offers, scattered, open for days: the alert is the product, and the page is what stands behind it.
- Readable: the official gazette (IMPO), the lists of calls of gub.uy, the Faculty of Medicine, INAU, and the board of the
  Sindicato Médico del Uruguay.
- Through the owner's own API, at their request (2026-12-29): Uruguay Concursa, Computrabajo, BuscoJobs and Gallito. They bring the
  work with patients and in private companies that the official lists lack.
- Not readable: the portal of ASSE answers 403. Institutions can send theirs through a form.

## Approaches

| Way                                 | For                                  | Against                                       |
| ----------------------------------- | ------------------------------------ | --------------------------------------------- |
| **A. Alert first, inside Trama**    | Same readers, mail, checks and panel | Shares the quota of 100 mails a day           |
| B. Job board with employer accounts | Employers manage their offers        | Accounts and support before there is an offer |
| C. A site of its own                | Its own name                         | Starts without a reader, a domain or a mailer |

The owner chose A.

## Decisions

- **Subscribing** takes a mail, one or more professions and, if wanted, kinds of work and departments. No account. It is
  confirmed by mail, and so is every change: whoever types somebody else's address changes nothing.
- **A mail only when there is something**: at most one a day, from 9 to 21, and nothing twice. The first one brings what is open.
- **An offer** is written by the model from the notice. Code checks that its quote and figures are there, and that the closing
  day is written in the notice: a day that is not is left out and the page says so. What fails twice waits in `/revision`.
- **What closed** stays at its address, says that it closed and is not indexed.
- **Institutions** send theirs through `/trabajo/publicar`; nothing goes out until a person approves it in `/revision`.
- **Privacy**: address, choices and which offers were sent. Gone on unsubscribing. Pages with filters are not measured.

## Left out

Employer accounts, applying from the site, a tool for the API and the MCP server.

## How we know that it works

Confirmed subscribers, in `/revision`, and `source_open` on the pages of the offers.
