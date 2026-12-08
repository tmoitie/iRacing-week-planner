// @flow

import * as React from 'react';
import { useTranslation } from 'react-i18next';

import mainStyles from '../styles/main.module.scss';
import styles from './styles/coachDave.module.scss';

import '@blueprintjs/core/lib/css/blueprint.css';

export default function CoachDaveSponsor(): React.Node {
  const { t } = useTranslation();

  const clickSponsor = () => {
    window.dataLayer.push({
      event: 'select_content',
      contentType: 'sponsor',
      contentID: 'Coach Dave Setups',
    });
  };

  return (
    <div className={styles.sponsoredContainer}>
      <a
        onClick={clickSponsor}
        href="https://coachdaveacademy.com/iracing-setups/?utm_source=iracing-week-planner&utm_medium=sponsorship&utm_campaign=weekly-planner"
        rel="sponsored"
        className={styles.sponsoredLink}
      >
        <h4 className={styles.sponsoredHeader}>
          {t('Sponsored')}
        </h4>
        <h3 className={styles.sponsoredTitle}>
          {t('Pro iRacing setups, every week')}
        </h3>
        <p className={styles.sponsoredBody}>
          {t('Built and tested by 10k+ iRating drivers for every car and track, and installed for you by Coach Dave Delta.')}
        </p>
        <p
          className={`${mainStyles.btn} ${mainStyles['btn-primary']} ${styles.button}`}
        >
          {t('Get iRacing setups')}
        </p>
      </a>
    </div>
  );
}
