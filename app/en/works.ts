import { publicCards } from '@/lib/cards';
import shonin from '@/data/encyclopedias/shonin.json';
import { bookPath, cardPath } from '@/lib/workPaths';

// Only the English text lives here. The artwork and original links come from the catalog.
const translations = [
  {
    id: 'c018',
    title: 'The Same Mountain',
    alt: 'Three people look up at a mountain from different sides.',
    caption: 'West: “Beautiful.” South: “Jagged.” East: “Dark.”',
    text: 'Where we stand is a kind of filter. The view can change completely, along with what we make of it and how we feel. Every view of the mountain is true. And each shows us only a sliver of it.',
  },
  {
    id: 'c005',
    title: 'Rubbing It In with Our Own Ruler',
    alt: 'A man grinds the end of a ruler into another man’s cheek.',
    caption: 'On the ruler: “My beliefs. My sense of justice.”',
    text: 'We can be remarkably unaware of how we press our values on others. Truth or common sense, whatever it is, as long as we keep pressing, there’s no room for harmony to take root.',
  },
  {
    id: 'c004',
    title: 'The Ego Filter We Never Take Off',
    alt: 'Five people wear very different pairs of glasses.',
    text: 'How differently we see the world! Given what we believe and how we’d like to feel, we see what we want to see. We can hardly feel the filter on our faces.',
  },
  {
    id: 'c024',
    title: 'Fully Automatic',
    alt: 'A smiling operator pulls a lever at a control panel.',
    caption: '“Let’s put out about three minutes of anger. And while we’re at it, secrete a steady stream of thoughts that won’t stop!”',
    text: 'We don’t decide ahead of time what to feel or think. Feelings and thoughts arise on their own, as reactions. The names and meanings come later.',
  },
  {
    id: 'c072',
    title: 'When the Means Become the End',
    alt: 'Three bathers soak in a hot spring. A cat climbs the steps to a flag.',
    caption: 'The sign: “The Baths of Means. First, get qualified. First, save up. First, get to know yourself.” The flag: “Putting it into practice.”',
    text: 'Studying, saving, reading, holding meetings, working, looking after our health. All ways of getting somewhere. Before we know it, they’ve become the destination, and we never quite get around to doing what we set out to do.',
  },
  {
    id: 'c030',
    title: 'The Ear Closest to the Advice',
    alt: 'A speaker addresses two listeners. The speech bubble curves back toward the speaker’s ear.',
    caption: '“Advice.”',
    text: 'A parent offers a child some advice. A boss offers some to an employee. One friend to another. Sometimes the person who most needs to hear those words is the one saying them.',
  },
  {
    id: 'shonin-001',
    title: 'Waiting to Be Invited',
    alt: 'A person rests their cheek on one hand and looks at a restaurant post on a phone.',
    caption: 'On the phone: “Anyone want to come here with me sometime? ✨”',
    text: 'Instead of inviting someone, we wait for an invitation. It’s easier to feel we matter that way. And our pride stays intact.',
  },
  {
    id: 'shonin-002',
    title: 'Being Asked for Advice Is Nourishing',
    alt: 'One woman leans in with her hands clasped. The other listens, chin in hand.',
    text: 'It feels good when someone comes to us for advice. As if that alone were proof of our worth.',
  },
];

export const works = translations.map(work => {
  const card = publicCards.find(card => card.id === work.id);
  const item = shonin.items.find(item => item.id === work.id);
  if (card) {
    return { ...work, width: 1200, height: 800, image: card.image, href: cardPath(card.id), original: card.name };
  }
  if (item) {
    return { ...work, width: 1000, height: 1000, image: item.image, href: bookPath(shonin.id) + '#' + item.id, original: item.title };
  }
  throw new Error('Missing original: ' + work.id);
});
