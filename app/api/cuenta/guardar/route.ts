import { done, own } from '../own';
import { save } from '@/lib/account';
import { cameFrom, field } from '@/lib/requests';
import { storyBySlug } from '@/lib/stories';

export const POST = own((form, reader, request) => {
  const story = storyBySlug(field(form, 'nota', 200));
  if (!story) return new Response('No existe esa nota', { status: 404 });
  save(reader.id, story, field(form, 'poner', 2) === 'si');
  return done(request, cameFrom(request));
});
