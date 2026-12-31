import chevron from '../../assets/icons/chevron.svg';
import close from '../../assets/icons/close.svg';
import likeFill from '../../assets/icons/like-fill.svg';
import likeLine from '../../assets/icons/like-line.svg';
import listLike from '../../assets/icons/list-like.svg';
import listUnlike from '../../assets/icons/list-unlike.svg';
import popupClose from '../../assets/icons/popup-close.svg';
import search from '../../assets/icons/search.svg';
import selectChevron from '../../assets/icons/select-chevron.svg';

export function SearchIcon() {
  return <img src={search} width={30} height={30} alt="" />;
}

export function CloseIcon() {
  return <img src={close} width={24} height={24} alt="" />;
}

export function PopupCloseIcon() {
  return (
    <span style={{ display: 'grid', placeItems: 'center', width: 20, height: 20 }}>
      <img src={popupClose} width={11.6667} height={11.6667} alt="" />
    </span>
  );
}

export function SelectChevronIcon() {
  return <img src={selectChevron} width={20} height={20} alt="" />;
}

/** 원본이 오른쪽 방향이라 회전해서 사용 */
export function ChevronIcon({ up = false }: { up?: boolean }) {
  return (
    <img src={chevron} width={8} height={14} alt="" style={{ transform: `rotate(${up ? -90 : 90}deg)` }} />
  );
}

/** 흰 외곽선 하트 위에 빨간 하트를 겹침 */
export function ListHeartIcon({ filled }: { filled: boolean }) {
  return (
    <span style={{ position: 'relative', display: 'block', width: 16, height: 16 }}>
      <img src={listUnlike} width={16} height={16} alt="" style={{ position: 'absolute', inset: 0 }} />
      {filled && <img src={listLike} width={16} height={16} alt="" style={{ position: 'absolute', inset: 0 }} />}
    </span>
  );
}

export function DetailHeartIcon({ filled }: { filled: boolean }) {
  return (
    <span style={{ display: 'grid', placeItems: 'center', width: 24, height: 24 }}>
      {filled ? (
        <img src={likeFill} width={24} height={24} alt="" />
      ) : (
        <img src={likeLine} width={22} height={19.1631} alt="" />
      )}
    </span>
  );
}
