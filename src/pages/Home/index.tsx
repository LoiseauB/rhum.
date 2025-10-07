import { BeerBottle, MagnifyingGlass, PlusCircle } from '@phosphor-icons/react';

import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import HomeHero from '../../components/Home/HomeHero';
import useTitle from '../../hooks/useTitle';
import { setConfig } from '../../store/features/configSlice';
import { useAppSelector } from '../../store/hook';

const HomePage = () => {
  useTitle('Accueil');
  const { categories } = useAppSelector(state => state.config);
  const dispatch = useDispatch();
  useEffect(() => {
    if (categories.length > 0) return;
    fetch(`${import.meta.env.VITE_API_HOST}/config`)
      .then(response => response.json())
      .then(data => {
        try {
          dispatch(setConfig(data.data));
        } catch (error) {
          console.error(error);
        }
      })
      .catch(error => console.error('Erreur:', error));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categories.length]);
  return (
    <>
      <HomeHero />
      <section className="p-10 flex justify-center gap-5">
        <div className="flex flex-col items-center w-home-text gap-3">
          <BeerBottle size={106} weight="fill" className="icon-home" />
          <p className="text-lg">
            Découvre un répertoire de rhum avec leur fiche technique
          </p>
        </div>
        <div className="flex flex-col items-center w-home-text gap-3">
          <PlusCircle size={106} weight="fill" className="icon-home" />
          <p className="text-lg">
            Ajoute tes bouteilles préférées dans ta collection
          </p>
        </div>
        <div className="flex flex-col items-center w-home-text gap-3">
          <MagnifyingGlass size={106} className="icon-home" />
          <p className="text-lg">
            Trouve ta prochaine dégustation grâce à notre système de recherche
          </p>
        </div>
      </section>
    </>
  );
};

export default HomePage;
