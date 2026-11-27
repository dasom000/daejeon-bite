import { useState, useEffect } from 'react'
import RecordForm from './components/RecordForm.jsx'
import restaurants from './data/restaurants.js'
import RestaurantCard from './components/RestaurantCard'
import RestaurantDetail from './components/RestaurantDetail'

//로컬스토리지 저장 이름
const STORAGE_KEY = 'daejeon-bite-restaurants'

const regions = ['전체', '동구', '중구', '서구', '유성구', '대덕구']

function App() {
  const [selectedRegion, setSelectedRegion] = useState('전체')
  const [keyword, setKeyword] = useState('')
  //앱을 열 때 저장된 기록이 있으면 그걸 쓰고, 없으면 예시 데이터 사용
  const [restaurantList, setRestaurantList] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : restaurants
  })
  //열림상태 state - false(닫힘) true(열림)
  const[isFormOpen , setIsFormOpen] = useState(false)
  const[selectedId, setSelectedId] = useState(null)

  //맛집 목록이 바뀔 때마다 브라우저(localStorage)에 자동 저장
  useEffect(() => {                         
      try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(restaurantList))
        } catch {
          alert('저장 공간이 부족해요. 사진이 많은 기록을 일부 삭제해 주세요.')
        }
      }, [restaurantList])  //restaurantList가 바뀔 때만 실행 (추가·삭제할 때)
      const selectedRestaurant = restaurantList.find((restaurant) => restaurant.id === selectedId)
      const filteredRestaurants = restaurantList.filter((restaurant) => {
        const matchesRegion = selectedRegion === '전체' || restaurant.region === selectedRegion
        const matchesKeyword = restaurant.name.includes(keyword) || restaurant.menu.includes(keyword)
        return matchesRegion && matchesKeyword
      })
  
//필터 초기화
  const resetFilter = () => {
    setSelectedRegion('전체')
    setKeyword('')
  } 
  
  const addRestaurant = (newRestarant) => {
    setRestaurantList([newRestarant, ...restaurantList])
    setIsFormOpen(false)
    resetFilter()
  }
  //기록 삭제하기
  const deleteRestaurant = (id) => {
  if (!window.confirm('이 기록을 삭제할까요?')) return
  setRestaurantList(restaurantList.filter((restaurant) => restaurant.id !== id))
  setSelectedId(null)
  }

  return (
    <div className="min-h-screen bg-neutral-100">
      <div className="mx-auto min-h-screen max-w-120 bg-white">
        {/* 상단 앱바 */}
        <header className="sticky top-0 z-10 flex h-14 items-center border-b border-neutral-100 bg-white px-5">
          <h1 className="text-lg font-bold text-brand">대전 한입</h1>
        </header>
 
        <main className="px-5 pt-4 pb-28">
          {/* 검색창 */}
          <div className="flex h-11 items-center gap-2 rounded-xl bg-neutral-100 px-4">
            <svg className="size-4 shrink-0 text-neutral-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              placeholder="식당 이름, 메뉴로 검색"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-400"
            />
          </div>
 
          {/* 지역 필터 */}
         <div className="mt-4 flex gap-2 overflow-x-auto">
            {regions.map((region) => (
              <button
                key={region}
                onClick={() => setSelectedRegion(region)}
                className={
                  region === selectedRegion
                    ? 'shrink-0 rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white'
                    : 'shrink-0 rounded-full border border-neutral-200 px-4 py-2 text-sm text-neutral-600'
                }
              >
                {region}
              </button>
            ))}
          </div>

 
          {/* 목록 제목 */}
          <div className="mt-8 flex items-center justify-between">
            <h2 className="font-bold text-neutral-900">
              나의 맛집 기록 <span className="text-brand">{filteredRestaurants.length}</span>
            </h2>
            <button className="text-sm text-neutral-500">최신순</button>
          </div>
 
          {/* 맛집 목록 */}
           {/*기록이 하나도 없을 떄 */}
           {restaurantList.length === 0 &&(
            <div className="flex flex-col items-center py-20 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-brand-light">
              <svg className="size-7 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <p className="mt-4 font-bold text-neutral-900">아직 기록한 맛집이 없어요</p>
            <p className="mt-1 text-sm text-neutral-500">+ 버튼을 눌러 첫 번째 맛집을 기록해 보세요.</p>
            </div>
           )}
           {/*조건에 맞는 맛집이 없을 때 */}
           {restaurantList.length > 0 && filteredRestaurants.length === 0 &&(
            <div className='flex flex-col items-center py-20 text-center'>
              <p className='font-bold text-neutral-900'>조건에 맞는 맛집이 없어요</p>
              <p className='mt-1 text-sm text-neutral-500'>검색어나 지역을 바꿔보세요.</p>
              <button 
                onClick={resetFilter}
                className='mt-5 rounded-full border border-neutral-200 px-4 py-2 text-sm text-neutral-700'
              >
                필터초기화
              </button>
            </div>
           )}
           {/*맛집 목록 있을 떄*/}
          {filteredRestaurants.length > 0 && (
              <ul className="mt-2 divide-y divide-neutral-100">
                {filteredRestaurants.map((restaurant) => (
                  <RestaurantCard
                    key={restaurant.id}
                    name={restaurant.name}
                    address={restaurant.address}
                    menu={restaurant.menu}
                    rating={restaurant.rating}
                    visitDate={restaurant.visitDate}
                    revisit={restaurant.revisit}
                    image={restaurant.image}
                    onSelect={() => setSelectedId(restaurant.id)}
                  />
                ))}
              </ul>
            )}
        </main>
 
        {/* 기록 추가 버튼 */}
        <div className="pointer-events-none fixed inset-x-0 bottom-6">
          <div className="mx-auto flex max-w-120 justify-end px-5">
            <button
              aria-label="맛집 기록 추가"
              onClick={ () => setIsFormOpen(true) }
              className="pointer-events-auto flex size-14 items-center justify-center rounded-full bg-brand text-white shadow-lg"
            >
              <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M5 12h14" />
                <path d="M12 5v14" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* 기록 상세 화면*/}
      {selectedRestaurant && (
        <RestaurantDetail
          restaurant={selectedRestaurant}
          onClose={() => setSelectedId(null)} 
          onDelete={() => deleteRestaurant(selectedRestaurant.id)}
        />
      )}

      {/* 기록 추가 화면 */}
      {isFormOpen && (
        <RecordForm
          regions={regions.slice(1)}
          onSubmit={addRestaurant}
          onClose={() => setIsFormOpen(false)} 
        />
      )}
    </div>
  )
}
 
export default App
