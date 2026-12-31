import React from 'react';
import { indiaRegions } from './indiaTravelMap';
import styles from './AgentsAtWork.module.css';

const unionTerritories = new Set([
  'Andaman & Nicobar',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu & Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
]);

const traveled = indiaRegions.filter(([, , unvisited]) => !unvisited);
const territoriesTraveled = traveled.filter(([name]) => unionTerritories.has(name)).length;
const statesTraveled = traveled.length - territoriesTraveled;

export default function TravelMap() {
  return (
    <section id="travel" className={styles.travelSection} aria-labelledby="travel-heading" data-section>
      <h2 id="travel-heading" data-block data-agent="Atlas" data-log="introduced the travel map">
        <span className={styles.fill}>Where I’ve been</span>
      </h2>
      <div className={styles.travelGrid}>
        <figure className={styles.travelMap} data-block data-agent="Horizon" data-log="drew the India travel map">
          <div className={styles.fill}>
            <svg viewBox="0 0 455 414" role="img" aria-labelledby="india-map-title" aria-describedby="india-map-description">
              <title id="india-map-title">My travels across India</title>
              <desc id="india-map-description">Blue marks the states and union territories I’ve traveled to. Amber marks those I haven’t traveled to.</desc>
              {indiaRegions.map(([name, path, unvisited]) => (
                <path d={path} key={name} fillRule="evenodd" className={unvisited ? styles.unvisitedRegion : styles.traveledRegion}>
                  <title>{name} · {unvisited ? 'Not traveled' : 'Traveled'}</title>
                </path>
              ))}
            </svg>
            <figcaption>Boundaries adapted from <a href="https://www.geoboundaries.org/api/current/gbOpen/IND/ADM1/">geoBoundaries / DataMeet India</a></figcaption>
          </div>
        </figure>
        <div className={styles.travelNotes} data-block data-agent="Atlas" data-log="added travel highlights and map key">
          <div className={styles.fill}>
            <p className={styles.travelCount}><strong>{traveled.length}</strong> states and union territories visited</p>
            <div className={styles.travelLegend}>
              <p><span className={styles.traveledKey} aria-hidden="true" /><span><strong>Traveled</strong><br />{statesTraveled} states and {territoriesTraveled} union territories.</span></p>
              <p><span className={styles.unvisitedKey} aria-hidden="true" /><span><strong>Not traveled</strong><br />Jammu and Kashmir, Himachal Pradesh, Northeast India, Telangana, West Bengal, and Bihar.</span></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
