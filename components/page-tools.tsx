import { Listen } from './listen';
import { ReadingButton } from './reading';
import { Share } from './share';

/** What a reader can do with any page: hear it, read it with other letters or colours, and send it. `alone`: there is no page to send. */
export const PageTools = ({ alone }: { alone?: boolean }) => (
  <div data-chrome className="flex flex-wrap gap-2">
    <Listen />
    <ReadingButton />
    {!alone && <Share />}
  </div>
);
