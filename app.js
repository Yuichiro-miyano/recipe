// === 状態管理 ===
const state = {
    selectedMood: null,
    selectedIngredients: new Set(),
    currentServings: null,
    baseServings: null
};

// === DOM要素 ===
const steps = {
    mood: document.getElementById("step-mood"),
    ingredients: document.getElementById("step-ingredients"),
    results: document.getElementById("step-results"),
    detail: document.getElementById("step-detail")
};

// === ステップ切り替え ===
function showStep(stepName) {
    Object.values(steps).forEach(el => el.classList.remove("active"));
    steps[stepName].classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// === ステップ1: 気分選択 ===
document.querySelectorAll(".mood-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".mood-btn").forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        state.selectedMood = btn.dataset.mood;
        // 少し待ってから次のステップへ
        setTimeout(() => showStep("ingredients"), 300);
    });
});

// === ステップ2: 材料選択 ===
document.querySelectorAll(".ingredient-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        btn.classList.toggle("selected");
        const ingredient = btn.dataset.ingredient;
        if (state.selectedIngredients.has(ingredient)) {
            state.selectedIngredients.delete(ingredient);
        } else {
            state.selectedIngredients.add(ingredient);
        }
        // ボタン有効化
        document.getElementById("btn-find-recipes").disabled = state.selectedIngredients.size === 0;
    });
});

document.getElementById("btn-back-to-mood").addEventListener("click", () => {
    showStep("mood");
});

document.getElementById("btn-find-recipes").addEventListener("click", () => {
    showRecipeResults();
    showStep("results");
});

// === ステップ3: レシピ検索・表示 ===
function findRecipes() {
    const mood = state.selectedMood;
    const userIngredients = state.selectedIngredients;

    // 気分が一致するレシピをフィルタ
    const moodMatches = RECIPES.filter(r => r.mood.includes(mood));

    // 各レシピの材料マッチ率を計算
    const scored = moodMatches.map(recipe => {
        // レシピの主要材料（調味料を除く）
        const mainIngredients = recipe.ingredients.filter(ing =>
            !isCondiment(ing.name)
        );
        const matched = mainIngredients.filter(ing =>
            userIngredients.has(ing.name)
        );
        const matchCount = matched.length;
        const matchRatio = mainIngredients.length > 0
            ? matchCount / mainIngredients.length
            : 0;
        return { recipe, matchCount, matchRatio, totalMain: mainIngredients.length };
    });

    // マッチ率でソート（1つ以上一致するものを返す）
    return scored
        .filter(s => s.matchCount >= 1)
        .sort((a, b) => b.matchRatio - a.matchRatio || b.matchCount - a.matchCount);
}

function isCondiment(name) {
    const condiments = [
        "醤油", "みりん", "酒", "砂糖", "塩", "塩コショウ", "サラダ油",
        "ごま油", "オリーブオイル", "ケチャップ", "ウスターソース", "マヨネーズ",
        "味噌", "酢", "ポン酢", "めんつゆ", "豆板醤", "鶏ガラスープ",
        "鶏ガラスープの素", "コンソメ", "だし汁", "片栗粉", "レモン汁",
        "水", "氷", "唐辛子", "キムチ"
    ];
    return condiments.includes(name);
}

function showRecipeResults() {
    const results = findRecipes();
    const listEl = document.getElementById("recipe-list");
    const noResults = document.getElementById("no-results");
    const infoEl = document.getElementById("results-info");

    listEl.innerHTML = "";

    if (results.length === 0) {
        noResults.style.display = "block";
        infoEl.textContent = "";
        return;
    }

    noResults.style.display = "none";
    infoEl.textContent = `「${state.selectedMood}」な気分にぴったりのレシピが ${results.length} 件見つかりました`;

    results.forEach(({ recipe, matchCount, totalMain }) => {
        const card = document.createElement("div");
        card.className = "recipe-card";
        card.innerHTML = `
            <span class="recipe-card-icon">${recipe.icon}</span>
            <div class="recipe-card-body">
                <div class="recipe-card-name">${recipe.name}</div>
                <div class="recipe-card-meta">
                    <span>⏱ ${recipe.time}分</span>
                    <span>👤 ${recipe.servings}人分</span>
                </div>
            </div>
            <span class="recipe-card-match">材料 ${matchCount}/${totalMain} 一致</span>
        `;
        card.addEventListener("click", () => {
            showRecipeDetail(recipe);
            showStep("detail");
        });
        listEl.appendChild(card);
    });
}

// === ステップ4: レシピ詳細 ===
function showRecipeDetail(recipe) {
    state.currentServings = recipe.servings;
    state.baseServings = recipe.servings;

    const detailEl = document.getElementById("recipe-detail");
    renderDetail(detailEl, recipe);
}

function renderDetail(container, recipe) {
    const servings = state.currentServings;
    const ratio = servings / state.baseServings;

    const ingredientItems = recipe.ingredients.map(ing => {
        const have = state.selectedIngredients.has(ing.name);
        const haveClass = have ? "have" : "";
        let amountText;
        if (ing.amount === null) {
            amountText = ing.unit;
        } else {
            const scaled = ing.amount * ratio;
            amountText = formatAmount(scaled) + ing.unit;
        }
        return `<li>
            <span class="ingredient-name ${haveClass}">${ing.name}</span>
            <span class="ingredient-amount">${amountText}</span>
        </li>`;
    }).join("");

    // 不足材料
    const missing = recipe.ingredients
        .filter(ing => !isCondiment(ing.name) && !state.selectedIngredients.has(ing.name))
        .map(ing => ing.name);

    const missingHtml = missing.length > 0
        ? `<div class="missing-notice">
            <strong>🛒 買い足しが必要な材料:</strong>
            ${missing.join("、")}
           </div>`
        : "";

    const stepsHtml = recipe.steps.map(s => `<li>${s}</li>`).join("");

    container.innerHTML = `
        <div class="detail-header">
            <span class="detail-icon">${recipe.icon}</span>
            <h3>${recipe.name}</h3>
            <div class="detail-meta">
                <span>⏱ 調理時間: ${recipe.time}分</span>
                <span>👤 基本: ${state.baseServings}人分</span>
            </div>
        </div>
        <div class="detail-body">
            <div class="serving-selector">
                <label>🍽 作る人数:</label>
                <div class="serving-control">
                    <button class="serving-btn" id="btn-serving-minus">−</button>
                    <span class="serving-count" id="serving-count">${servings}人分</span>
                    <button class="serving-btn" id="btn-serving-plus">＋</button>
                </div>
            </div>
            <div class="detail-section">
                <h4>材料（${servings}人分）</h4>
                <ul class="ingredient-list">${ingredientItems}</ul>
                ${missingHtml}
            </div>
            <div class="detail-section">
                <h4>作り方</h4>
                <ol class="steps-list">${stepsHtml}</ol>
            </div>
        </div>
    `;

    // 人数変更ボタン
    container.querySelector("#btn-serving-minus").addEventListener("click", () => {
        if (state.currentServings > 1) {
            state.currentServings--;
            renderDetail(container, recipe);
        }
    });
    container.querySelector("#btn-serving-plus").addEventListener("click", () => {
        if (state.currentServings < 10) {
            state.currentServings++;
            renderDetail(container, recipe);
        }
    });
}

function formatAmount(num) {
    if (Number.isInteger(num)) return num.toString();
    // 小数第1位まで
    const rounded = Math.round(num * 10) / 10;
    if (Number.isInteger(rounded)) return rounded.toString();
    return rounded.toFixed(1);
}

// === ナビゲーション ===
document.getElementById("btn-back-to-ingredients").addEventListener("click", () => {
    showStep("ingredients");
});

document.getElementById("btn-start-over").addEventListener("click", () => {
    // リセット
    state.selectedMood = null;
    state.selectedIngredients.clear();
    document.querySelectorAll(".mood-btn").forEach(b => b.classList.remove("selected"));
    document.querySelectorAll(".ingredient-btn").forEach(b => b.classList.remove("selected"));
    document.getElementById("btn-find-recipes").disabled = true;
    showStep("mood");
});

document.getElementById("btn-back-to-results").addEventListener("click", () => {
    showStep("results");
});
