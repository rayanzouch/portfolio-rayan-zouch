import { games, LanguageProps } from './profile'

export default function Gaming({ fr }: LanguageProps) {
  return (
    <section id="gaming" className="wrap block" aria-labelledby="games-title">
      <h2 id="games-title">{fr ? 'Jeux vidéo' : 'Gaming'}</h2>
      <p className="gaming-intro">
        {fr
          ? 'Si on se croise en partie, il y a de bonnes chances que je joue l’un de ces cinq persos.'
          : 'If we end up in the same lobby, chances are I’m playing one of these five.'}
      </p>
      <table className="ranks">
        <thead>
          <tr>
            <th scope="col">{fr ? 'Jeu' : 'Game'}</th>
            <th scope="col">{fr ? 'Mes persos préférés' : 'Favorite characters'}</th>
            <th scope="col">{fr ? 'Mon meilleur rang' : 'Peak rank'}</th>
          </tr>
        </thead>
        <tbody>
          {games(fr).map(({ game, favorites, rank, top, icon }) => (
            <tr key={game}>
              <th scope="row"><span className="game-title"><span className={'rank-icon ' + icon} aria-hidden />{game}</span></th>
              <td>{favorites}</td>
              <td><strong>{rank}</strong>{top && <small>{top}</small>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
