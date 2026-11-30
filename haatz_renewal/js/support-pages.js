/* 고객지원 하위 페이지의 검색 및 입력 확인 인터랙션 */
(() => {
  const manualForm = document.getElementById("manual-search");
  const manualQuery = document.getElementById("manual-query");
  const manualResult = document.getElementById("manual-result");
  if (manualForm && manualQuery && manualResult) {
    manualForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = manualQuery.value.trim();
      manualResult.querySelector("h3").textContent = query ? "일치하는 설명서 자료가 없습니다." : "검색어를 입력해 주세요.";
      manualResult.querySelector("p").textContent = query
        ? "현재 프로젝트에는 공식 모델별 설명서 파일이 연결되어 있지 않습니다."
        : "제품명 또는 모델명을 입력한 뒤 검색해 주세요.";
    });
  }

  const storeForm = document.getElementById("store-search");
  const storeResult = document.getElementById("store-result");
  if (storeForm && storeResult) {
    storeForm.addEventListener("submit", (event) => {
      event.preventDefault();
      storeResult.querySelector("h3").textContent = "확인된 판매처 정보가 없습니다.";
      storeResult.querySelector("p").textContent = "공식 판매처 데이터가 연결되면 선택한 조건에 맞는 결과를 표시할 수 있습니다.";
    });
  }

  document.querySelectorAll("[data-local-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const result = form.querySelector(".support-form-result");
      if (result) {
        result.hidden = false;
        result.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });
})();