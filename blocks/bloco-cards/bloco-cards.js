import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

function getCellText(cell) {
  return cell?.textContent.trim() || '';
}

function moveChildren(source, target) {
  while (source.firstChild) {
    target.append(source.firstChild);
  }
}

function buildCard(row) {
  const cells = [...row.children];
  if (!cells.length) {
    return null;
  }

  const [imageCell, nameCell, roleCell, bioCell, linkedinCell] = cells;
  const name = getCellText(nameCell);
  const item = document.createElement('li');
  item.className = 'bloco-cards-item';
  moveInstrumentation(row, item);

  const card = document.createElement('article');
  card.className = 'bloco-cards-card';

  const picture = imageCell?.querySelector('picture');
  const image = picture?.querySelector('img');
  if (picture && image) {
    const alt = image.alt || name;
    const optimizedPicture = createOptimizedPicture(
      image.src,
      alt,
      false,
      [{ width: '750' }],
    );
    moveInstrumentation(image, optimizedPicture.querySelector('img'));
    picture.replaceWith(optimizedPicture);

    const imageContainer = document.createElement('div');
    imageContainer.className = 'bloco-cards-image';
    imageContainer.append(optimizedPicture);
    card.append(imageContainer);
  }

  const content = document.createElement('div');
  content.className = 'bloco-cards-content';

  if (name) {
    const title = document.createElement('h3');
    title.className = 'bloco-cards-name';
    title.textContent = name;
    content.append(title);
  }

  const role = getCellText(roleCell);
  if (role) {
    const roleElement = document.createElement('p');
    roleElement.className = 'bloco-cards-role';
    roleElement.textContent = role;
    content.append(roleElement);
  }

  if (getCellText(bioCell)) {
    const bio = document.createElement('div');
    bio.className = 'bloco-cards-bio';
    moveChildren(bioCell, bio);
    content.append(bio);
  }

  const linkedin = linkedinCell?.querySelector('a');
  if (linkedin) {
    linkedin.className = 'bloco-cards-link';
    linkedin.textContent = 'LinkedIn';
    linkedin.setAttribute(
      'aria-label',
      name ? `Ver perfil de ${name} no LinkedIn` : 'Ver perfil no LinkedIn',
    );
    content.append(linkedin);
  }

  card.append(content);
  item.append(card);
  return item;
}

export default function decorate(block) {
  const list = document.createElement('ul');

  [...block.children].forEach((row) => {
    const card = buildCard(row);
    if (card) {
      list.append(card);
    }
  });

  block.replaceChildren(list);
}
