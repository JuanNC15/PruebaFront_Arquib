'use client';

import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import styles from './SearchBar.module.css';

type Props = {
  value: string;
  onChange: (value: string) => void;
  /** true mientras esperamos el debounce, para dar feedback */
  pending?: boolean;
};

export function SearchBar({ value, onChange, pending = false }: Props) {
  return (
    <div className={styles.wrapper} role="search">
      <label htmlFor="character-search" className={styles.label}>
        Buscar personaje por nombre
      </label>
      <Input
        id="character-search"
        size="large"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Ej: Leia, Yoda, Skywalker…"
        prefix={<SearchOutlined aria-hidden className={pending ? styles.pending : undefined} />}
        allowClear
        autoComplete="off"
        spellCheck={false}
      />
    </div>
  );
}
