// EquipamentChoice/HeaderChoice/index.js
import React from 'react';
import styles from './HeaderChoice.module.css';

const HeaderChoice = () => {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Escolha o modelo</h1>
    </header>
  );
};

export default HeaderChoice;