import { NavLink } from 'react-router-dom';

import Button from '../common/Button';
import LikeButton from '../common/LikeButton';

type Props = {
  name: string;
  index: number;
  country: string;
  category: string;
  imageUrl: string;
};

const BottleCard = ({ index, name, country, category, imageUrl }: Props) => {
  return (
    <article className="flex gap-2">
      <div className="bg-secondary size-bottle">
        <img src={imageUrl} className="size-bottle-img" alt={name} />
      </div>
      <div className="flex flex-col gap-2 size-bottle-text overflow-hidden">
        <NavLink
          to={'/bottles/' + index + '?name=' + name}
          className="text-nav text-primary">
          {name}
        </NavLink>
        <p>Pays d&apos;origine: {country}</p>
        <p>Catégories: {category}</p>
        <div className="flex w-full justify-end gap-2">
          <LikeButton bottleId={index} />
          <Button asNavLink href={'/bottles/' + index + '?name=' + name}>
            Voir les détails
          </Button>
        </div>
      </div>
    </article>
  );
};

export default BottleCard;
