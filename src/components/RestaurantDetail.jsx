//상세화면

import getImageSrc from '../utils/getImageSrc'

function RestaurantDetail({ restaurant, onClose, onDelete }) {
  const { name, region, address, menu, rating, visitDate, revisit, image } = restaurant
  const mapUrl = `https://map.kakao.com/link/search/${encodeURIComponent(address || `대전 ${name}`)}`

  return (
    <div className="fixed inset-0 z-20 flex items-end justify-center bg-black/40" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-120 overflow-y-auto rounded-t-3xl bg-white px-5 pt-6 pb-8"
      >
        {/* 닫기 */}
        <div className="flex justify-end">
          <button onClick={onClose} className="text-sm text-neutral-500">
            닫기
          </button>
        </div>

        {/* 사진 */}
        {image && (
          <img src={getImageSrc(image)} alt={name} className="mt-3 aspect-4/3 w-full rounded-2xl object-cover" />
        )}

        {/* 이름 */}
        <div className="mt-5 flex items-center gap-2">
          <h2 className="text-xl font-bold text-neutral-900">{name}</h2>
          {revisit && (
            <span className="rounded-md bg-brand-light px-1.5 py-0.5 text-xs font-medium text-brand">재방문</span>
          )}
        </div>

        {/* 정보 */}
        <dl className="mt-5 grid grid-cols-[72px_1fr] gap-y-3 text-sm">
          <dt className="text-neutral-500">지역</dt>
          <dd className="text-neutral-900">{region}</dd>
          <dt className="text-neutral-500">주소</dt>
          <dd className="text-neutral-900">{address || '-'}</dd>
          <dt className="text-neutral-500">메뉴</dt>
          <dd className="text-neutral-900">{menu || '-'}</dd>
          <dt className="text-neutral-500">별점</dt>
          <dd className="font-bold text-neutral-900">
            <span className="text-amber-400">★</span> {rating.toFixed(1)}
          </dd>
          <dt className="text-neutral-500">방문 날짜</dt>
          <dd className="text-neutral-900">{visitDate}</dd>
        </dl>

        {/* 버튼 */}
        <a
          href={mapUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-8 flex h-12 w-full items-center justify-center rounded-xl bg-brand font-bold text-white"
        >
          카카오맵에서 보기
        </a>
        <button onClick={onDelete} className="mt-3 h-12 w-full text-sm text-neutral-400">
          기록 삭제
        </button>
      </div>
    </div>
  )
}

export default RestaurantDetail