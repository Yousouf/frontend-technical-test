import styles from './Avatar.module.css'

const COLORS = ['#1f6fb2', '#a8328a', '#1b7a5a', '#c22f3d', '#6a4bc4']

interface Props {
  id: number
  nickname: string
}

export default function Avatar({ id, nickname }: Props) {
  return (
    <span
      className={styles.avatar}
      style={{ backgroundColor: COLORS[id % COLORS.length] }}
      aria-hidden="true"
    >
      {nickname.charAt(0).toUpperCase()}
    </span>
  )
}