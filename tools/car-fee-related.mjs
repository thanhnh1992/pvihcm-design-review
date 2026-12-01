import { isVinfastElectric } from './car-fee-rates.mjs';

const comparisonGroups = [
  ['mazda-mazda2', 'toyota-vios', 'hyundai-accent', 'honda-city', 'peugeot-208'],
  ['toyota-wigo', 'hyundai-grand-i10', 'kia-morning'],
  ['mazda-cx-3', 'toyota-raize', 'hyundai-venue', 'kia-sonet'],
  ['mazda-cx-30', 'toyota-yaris-cross', 'hyundai-creta', 'kia-seltos', 'honda-hr-v', 'peugeot-2008'],
  ['mazda-mazda3', 'toyota-corolla-altis', 'hyundai-elantra', 'kia-k3', 'honda-civic', 'peugeot-408'],
  ['mazda-cx-5', 'toyota-corolla-cross', 'hyundai-tucson', 'kia-sportage', 'honda-cr-v', 'subaru-forester', 'peugeot-3008'],
  ['mazda-mazda6', 'toyota-camry', 'honda-accord', 'kia-k5'],
  ['mazda-cx-8', 'hyundai-santa-fe', 'toyota-fortuner', 'kia-sorento', 'hyundai-palisade', 'peugeot-5008'],
  ['toyota-innova', 'toyota-innova-cross', 'toyota-veloz-cross', 'toyota-avanza-premio', 'hyundai-stargazer', 'hyundai-custin', 'kia-carens'],
  ['toyota-hilux', 'mazda-bt50', 'vinfast-vf-wild'],
  ['mercedes-benz-cla-dien', 'hyundai-ioniq-5', 'volvo-ex30', 'mercedes-benz-eqb'],
  ['mercedes-benz-eqs', 'mercedes-benz-maybach-eqs-680-suv', 'mercedes-benz-eqe', 'volvo-es90'],
];
const adjacentModels = { 'mazda-mazda2': ['mazda-mazda3'] };

function describe(article) {
  const data = article.data || {};
  return {
    slug: data.slug,
    brand: article.brand,
    electric: Boolean(data.profile?.includes('electric') || isVinfastElectric(article.brand, article.model)),
    price: data.variants?.[0]?.[1],
  };
}

export function relatedCarArticles(article, entries, postUrl) {
  const current = describe(article);
  const groups = comparisonGroups.filter((group) => group.includes(current.slug));
  return entries
    .filter((candidate) => candidate !== article && !candidate.post.noindex && !candidate.data?.overview)
    .map((candidate) => {
      const peer = describe(candidate);
      const comparable = groups.some((group) => group.includes(peer.slug));
      const adjacent = adjacentModels[current.slug]?.includes(peer.slug);
      const sameBrand = peer.brand === current.brand;
      const sameElectric = current.electric && peer.electric;
      const distance = current.price && peer.price ? Math.abs(current.price - peer.price) : Infinity;
      const score = (comparable ? 8 : adjacent ? 6 : 0) + (sameElectric ? 6 : 0) + (sameBrand ? 3 : 0);
      return { candidate, comparable, sameBrand, sameElectric, distance, score };
    })
    .sort((a, b) => b.score - a.score || a.distance - b.distance)
    .slice(0, 4)
    .map(({ candidate, comparable, sameBrand, sameElectric }) => ({
      href: postUrl(candidate.post),
      img: candidate.hero.name,
      w: candidate.hero.w,
      h: candidate.hero.h,
      alt: candidate.post.alt,
      k: sameElectric ? 'Xe thuần điện' : comparable ? 'Xe cùng nhóm' : sameBrand ? 'Cùng hãng ' + candidate.brand : 'Phí bảo hiểm xe',
      title: 'Phí bảo hiểm ' + (candidate.data?.fullName || candidate.brand + ' ' + (candidate.data?.displayModel || candidate.model)),
      text: sameElectric ? 'Phí và quyền lợi bảo hiểm pin' : '',
    }));
}
