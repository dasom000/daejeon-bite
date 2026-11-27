import { useState } from "react";
import resizeImage from "../utils/resizeImage";

const initialForm = {
  name: "",
  region: "",
  address: "",
  menu: "",
  rating: "5.0",
  visitDate: "",
  revisit: false,
  image: "",
};
const ratings = ["5.0", "4.5", "4.0", "3.5", "3.0", "2.5", "2.0", "1.5", "1.0"];
const inputClass =
  "mt-1.5 h-11 w-full rounded-xl border border-neutral-200 px-3 text-sm outline-none focus:border-brand";

function RecordForm({ regions, onSubmit, onClose }) {
  const [form, setForm] = useState(initialForm);

  //입력 항목마다 onChange 함수를 따로 만들면 코드가 너무 길어집니다. 그래서 handleChange 함수 하나로 모든 항목을 처리했습니다.
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    //...form (기존 입력값을 그대로 복사) [name]:value (지금 입력중인 항목만 새 값으로 바꾸기) , 체크박스는 체크여부, 나머지는 입력한 글자
  };

  //사진 골랐을 떄 실행할 함수
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const image = await resizeImage(file);
    setForm({ ...form, image });
  };

  //저장하기: handleSubmit
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      id: Date.now(),
      name: form.name.trim(),
      //trim() : 앞뒤에 실수로 들어간 띄어쓰기 지우기
      region: form.region,
      address: form.address.trim(),
      menu: form.menu.trim(),
      rating: Number(form.rating),
      visitDate: form.visitDate.replaceAll("-", "-"),
      revisit: form.revisit,
      image: form.image,
    });
  };
  //필수 항목 확인하기 식당 이름, 지역, 방문 날짜가 모두 입력되었을 때만 true가 됩니다. 저장 버튼에 disabled={!isValid}를 넣어서, 필수 항목이 비어 있으면 버튼을 누를 수 없게 했습니다.
  const isValid =
    form.name.trim() !== "" && form.region !== "" && form.visitDate !== "";

  return (
    <div
      className="fixed inset-0 z-20 flex items-end justify-center bg-black/40"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-120 overflow-y-auto rounded-t-3xl bg-white px-5 pt-6 pb-8"
      >
        {/* 제목 */}
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-neutral-900">맛집 기록하기</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-sm text-neutral-500"
          >
            닫기
          </button>
        </div>

        {/* 입력 항목 */}
        <div className="mt-6 flex flex-col gap-4">
          {/* 사진 선택함 */}
          <div className="text-sm font-medium text-neutral-700">
            사진
            <label className="mt-1.5 flex size-24 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-dashed border-neutral-300 bg-neutral-50 text-xs text-neutral-400">
              {form.image ? (
                <img src={form.image} alt="미리보기" className="size-full object-cover" />
              ) : (
                "+ 사진 추가"
              )}
              <input type="file" accept="image/*" onChange={handleImageChange}className="hidden" />
            </label>
          </div>
          <label className="text-sm font-medium text-neutral-700">
            식당 이름 <span className="text-brand">*</span>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="예) 한입 칼국수"
              className={inputClass}
            />
          </label>

          <label className="text-sm font-medium text-neutral-700">
            지역 <span className="text-brand">*</span>
            <select
              name="region"
              value={form.region}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">지역 선택</option>
              {regions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm font-medium text-neutral-700">
            주소
            <input
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="예) 대전 중구 ○○로 12"
              className={inputClass}
            />
          </label>

          <label className="text-sm font-medium text-neutral-700">
            먹은 메뉴
            <input
              name="menu"
              value={form.menu}
              onChange={handleChange}
              placeholder="예) 바지락 칼국수, 수육"
              className={inputClass}
            />
          </label>

          <div className="flex gap-3">
            <label className="flex-1 text-sm font-medium text-neutral-700">
              방문 날짜 <span className="text-brand">*</span>
              <input
                type="date"
                name="visitDate"
                value={form.visitDate}
                onChange={handleChange}
                className={inputClass}
              />
            </label>

            <label className="w-28 text-sm font-medium text-neutral-700">
              별점
              <select
                name="rating"
                value={form.rating}
                onChange={handleChange}
                className={inputClass}
              >
                {ratings.map((rating) => (
                  <option key={rating} value={rating}>
                    ★ {rating}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex items-center gap-2 text-sm text-neutral-700">
            <input
              type="checkbox"
              name="revisit"
              checked={form.revisit}
              onChange={handleChange}
              className="size-4 accent-brand"
            />
            다시 방문하고 싶어요
          </label>
        </div>

        {/* 저장 버튼 */}
        <button
          type="submit"
          disabled={!isValid}
          className="mt-8 h-12 w-full rounded-xl bg-brand font-bold text-white disabled:bg-neutral-200 disabled:text-neutral-400"
        >
          기록 저장하기
        </button>
      </form>
    </div>
  );
}

export default RecordForm;
