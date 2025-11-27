(function() {
	//#region 内部関数定義:updateList/updaterRule/invokeCode/attachPage
	/**
	 * 結果一覧を更新します。
	 *
	 * @param {HTMLElement} source - 更新要素
	 * @param {NodeList}    result - 抽出一覧
	 */
	function updateList(source, result) {
		source.innerHTML = '';
		const length = result.length;
		for (let index = 0; index < length; index ++) {
			const choose = result[index];
			const output = document.createElement('pre');
			output.className = 'result-item';
			output.innerText = choose.outerHTML;
			source.appendChild(output);
		}
	}
	/**
	 * 結果状態を更新します。
	 *
	 * @param {HTMLElement} source - 更新要素
	 * @param {string}      result - 結果状態
	 */
	function updateRule(source, result) {
		const choose = source.classList;
		choose.remove('nothing');
		choose.remove('failure');
		choose.remove('warning');
		choose.remove('success');
		choose.add(result);
	}
	/**
	 * 解析処理を実行します。
	 */
	function invokeCode() {
		const sourceCode = document.getElementById('sourceCode');
		const searchCode = document.getElementById('searchCode');
		const resultView = document.getElementById('resultView');
		const resultList = document.getElementById('resultList');
		try {
			resultView.innerHTML = sourceCode.value;
			updateList(resultList, resultView.querySelectorAll(searchCode.value));
			updateRule(resultList, "success");
		} catch (error) {
			resultList.innerText = '!!エラー!!\r\n' + error;
			updateRule(resultList, "failure");
		}
	}
	/**
	 * 初期画面を処理します。
	 */
	function attachPage() {
		document.getElementById('invokeNode').addEventListener('click', invokeCode);
		document.getElementById('sourceCode').value = [
			"<div class=\"rule-1\">L1</div>",
			"<div class=\"rule-1\">",
			"  <div class=\"rule-1\">L2-1</div>",
			"  <div class=\"rule-2\">L2-2</div>",
			"</div>",
			"<div class=\"rule-2\">L3</div>",
			"<div class=\"rule-2\">",
			"  <div class=\"rule-1\">L4-1</div>",
			"  <div class=\"rule-2\">L4-2</div>",
			"</div>"
		].join('\n');
	}
	//#endregion 内部関数定義:updateList/updaterRule/invokeCode/attachPage

	// イベント設定
	document.addEventListener('DOMContentLoaded', attachPage);
})();
