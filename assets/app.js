const storageKey = "amartbusiness-data";
const today = new Date().toISOString().slice(0, 10);

const seedData = {
    sales: [
        { id: crypto.randomUUID(), title: "Coffee beans order", amount: 220, date: today },
        { id: crypto.randomUUID(), title: "Bakery delivery", amount: 145, date: today },
        { id: crypto.randomUUID(), title: "Weekend preorder", amount: 320, date: shiftDate(-1) }
    ],
    expenses: [
        { id: crypto.randomUUID(), title: "Flour restock", category: "Inventory", amount: 90, date: today },
        { id: crypto.randomUUID(), title: "Fuel", category: "Transport", amount: 35, date: today },
        { id: crypto.randomUUID(), title: "Flyers", category: "Marketing", amount: 40, date: shiftDate(-2) }
    ],
    chat: [
        {
            id: crypto.randomUUID(),
            role: "assistant",
            message: "Hello. I can answer questions like profit today, total expenses, top spending category, or weekly sales."
        }
    ]
};

const state = loadState();

const saleForm = document.getElementById("saleForm");
const expenseForm = document.getElementById("expenseForm");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const resetDataBtn = document.getElementById("resetDataBtn");

saleForm.elements.date.value = today;
expenseForm.elements.date.value = today;

saleForm.addEventListener("submit", handleSaleSubmit);
expenseForm.addEventListener("submit", handleExpenseSubmit);
chatForm.addEventListener("submit", handleChatSubmit);
resetDataBtn.addEventListener("click", resetDemoData);

render();

function shiftDate(days) {
    const target = new Date();
    target.setDate(target.getDate() + days);
    return target.toISOString().slice(0, 10);
}

function loadState() {
    const stored = localStorage.getItem(storageKey);
    if (!stored) {
        localStorage.setItem(storageKey, JSON.stringify(seedData));
        return structuredClone(seedData);
    }

    try {
        return JSON.parse(stored);
    } catch (error) {
        localStorage.setItem(storageKey, JSON.stringify(seedData));
        return structuredClone(seedData);
    }
}

function saveState() {
    localStorage.setItem(storageKey, JSON.stringify(state));
}

function handleSaleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    state.sales.unshift({
        id: crypto.randomUUID(),
        title: formData.get("title").trim(),
        amount: Number(formData.get("amount")),
        date: formData.get("date")
    });

    event.currentTarget.reset();
    saleForm.elements.date.value = today;
    saveState();
    render();
}

function handleExpenseSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    state.expenses.unshift({
        id: crypto.randomUUID(),
        title: formData.get("title").trim(),
        category: formData.get("category"),
        amount: Number(formData.get("amount")),
        date: formData.get("date")
    });

    event.currentTarget.reset();
    expenseForm.elements.date.value = today;
    saveState();
    render();
}

function handleChatSubmit(event) {
    event.preventDefault();
    const message = chatInput.value.trim();
    if (!message) {
        return;
    }

    state.chat.push({
        id: crypto.randomUUID(),
        role: "user",
        message
    });

    state.chat.push({
        id: crypto.randomUUID(),
        role: "assistant",
        message: answerBusinessQuestion(message)
    });

    chatInput.value = "";
    saveState();
    renderChat();
}

function resetDemoData() {
    const freshData = structuredClone(seedData);
    state.sales = freshData.sales;
    state.expenses = freshData.expenses;
    state.chat = freshData.chat;
    saveState();
    render();
}

function answerBusinessQuestion(question) {
    const text = question.toLowerCase();
    const metrics = computeMetrics();

    if (text.includes("profit")) {
        return `Your profit for ${formatHumanDate(today)} is ${formatCurrency(metrics.todayProfit)}.`;
    }

    if (text.includes("sales") || text.includes("revenue")) {
        if (text.includes("week") || text.includes("7")) {
            return `Your revenue over the last 7 days is ${formatCurrency(metrics.weeklyRevenue)} with an average of ${formatCurrency(metrics.weeklyAverage)} per day.`;
        }

        return `Today's sales total ${formatCurrency(metrics.todaySales)} from ${metrics.todaySalesCount} sale entries.`;
    }

    if (text.includes("expense") || text.includes("spend") || text.includes("cost")) {
        return `Today's expenses total ${formatCurrency(metrics.todayExpenses)}. Your highest expense category is ${metrics.topExpenseCategory.name} at ${formatCurrency(metrics.topExpenseCategory.amount)}.`;
    }

    if (text.includes("recommend")) {
        return buildRecommendations(metrics)[0]?.description || "Your business looks balanced today. Keep tracking sales and costs.";
    }

    return "I can help with profit today, weekly sales, expenses, top spending category, and recommendations.";
}

function computeMetrics() {
    const todaySales = sumByDate(state.sales, today);
    const todayExpenses = sumByDate(state.expenses, today);
    const weeklyRevenue = sumLastDays(state.sales, 7);
    const weeklyAverage = weeklyRevenue / 7;
    const todayProfit = todaySales - todayExpenses;
    const salesYesterday = sumByDate(state.sales, shiftDate(-1));
    const expenseYesterday = sumByDate(state.expenses, shiftDate(-1));
    const salesTrend = salesYesterday === 0
        ? (todaySales === 0 ? 0 : 100)
        : ((todaySales - salesYesterday) / salesYesterday) * 100;
    const expenseTrend = expenseYesterday === 0 ? 0 : ((todayExpenses - expenseYesterday) / expenseYesterday) * 100;
    const expenseTotals = state.expenses.reduce((accumulator, expense) => {
        accumulator[expense.category] = (accumulator[expense.category] || 0) + expense.amount;
        return accumulator;
    }, {});
    const [topCategoryName = "No category", topCategoryAmount = 0] =
        Object.entries(expenseTotals).sort((left, right) => right[1] - left[1])[0] || [];

    return {
        todaySales,
        todayExpenses,
        todayProfit,
        weeklyRevenue,
        weeklyAverage,
        salesTrend,
        expenseTrend,
        todaySalesCount: state.sales.filter((entry) => entry.date === today).length,
        topExpenseCategory: {
            name: topCategoryName,
            amount: topCategoryAmount
        }
    };
}

function buildRecommendations(metrics) {
    const recommendations = [];

    if (metrics.todayProfit < 0) {
        recommendations.push({
            title: "Profit is negative today",
            description: "Expenses are higher than sales today. Review inventory and transport costs before the next purchase."
        });
    }

    if (metrics.topExpenseCategory.amount > metrics.weeklyRevenue * 0.3) {
        recommendations.push({
            title: `Watch ${metrics.topExpenseCategory.name} spending`,
            description: `This category accounts for a large share of your recent costs. Try setting a weekly cap or negotiating cheaper supply rates.`
        });
    }

    if (metrics.todaySales === 0) {
        recommendations.push({
            title: "No sales recorded today",
            description: "Record walk-in or delivery sales early so your profit and trend numbers stay accurate."
        });
    }

    if (metrics.weeklyRevenue > 0 && metrics.todaySales > metrics.weeklyAverage) {
        recommendations.push({
            title: "Sales are above your weekly average",
            description: "Today is outperforming your recent trend. Consider promoting the same best-selling product again tomorrow."
        });
    }

    if (recommendations.length === 0) {
        recommendations.push({
            title: "Business is stable today",
            description: "Sales, expenses, and profit are balanced. Keep logging transactions so the assistant can spot stronger patterns."
        });
    }

    return recommendations;
}

function render() {
    const metrics = computeMetrics();
    renderOverview(metrics);
    renderRecommendations(metrics);
    renderRecords("salesList", state.sales, false);
    renderRecords("expenseList", state.expenses, true);
    renderChat();
}

function renderOverview(metrics) {
    document.getElementById("todaySales").textContent = formatCurrency(metrics.todaySales);
    document.getElementById("todayExpenses").textContent = formatCurrency(metrics.todayExpenses);
    document.getElementById("todayProfit").textContent = formatCurrency(metrics.todayProfit);
    document.getElementById("weeklyRevenue").textContent = formatCurrency(metrics.weeklyRevenue);
    document.getElementById("weeklyAverage").textContent = `${formatCurrency(metrics.weeklyAverage)} daily average`;
    document.getElementById("salesTrend").textContent = `${formatTrend(metrics.salesTrend)} vs yesterday`;
    document.getElementById("expenseTrend").textContent = `${formatTrend(metrics.expenseTrend)} vs yesterday`;
    document.getElementById("profitStatus").textContent =
        metrics.todayProfit >= 0 ? "You're operating in profit today" : "You're running at a loss today";
}

function renderRecommendations(metrics) {
    const wrapper = document.getElementById("recommendations");
    const cards = buildRecommendations(metrics)
        .map((recommendation) => `
            <article class="recommendation-card">
                <strong>${escapeHtml(recommendation.title)}</strong>
                <p>${escapeHtml(recommendation.description)}</p>
            </article>
        `)
        .join("");

    wrapper.innerHTML = cards;
}

function renderRecords(targetId, records, showCategory) {
    const wrapper = document.getElementById(targetId);

    if (records.length === 0) {
        wrapper.innerHTML = `<div class="empty-state">Nothing here yet. Add your first record to start tracking.</div>`;
        return;
    }

    wrapper.innerHTML = records
        .slice(0, 6)
        .map((record) => `
            <article class="record-item">
                <div class="record-top">
                    <div>
                        <strong>${escapeHtml(record.title)}</strong>
                        <div class="record-meta">${showCategory ? `${escapeHtml(record.category)} - ` : ""}${formatHumanDate(record.date)}</div>
                    </div>
                    <div class="record-amount">${formatCurrency(record.amount)}</div>
                </div>
            </article>
        `)
        .join("");
}

function renderChat() {
    const wrapper = document.getElementById("chatMessages");
    wrapper.innerHTML = state.chat
        .slice(-6)
        .map((entry) => `
            <article class="chat-bubble ${entry.role}">
                <span class="chat-role">${escapeHtml(entry.role)}</span>
                <p>${escapeHtml(entry.message)}</p>
            </article>
        `)
        .join("");
}

function sumByDate(records, date) {
    return records
        .filter((record) => record.date === date)
        .reduce((total, record) => total + record.amount, 0);
}

function sumLastDays(records, days) {
    const start = new Date();
    start.setDate(start.getDate() - (days - 1));
    start.setHours(0, 0, 0, 0);

    return records.reduce((total, record) => {
        return new Date(record.date) >= start ? total + record.amount : total;
    }, 0);
}

function formatCurrency(amount) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(amount);
}

function formatTrend(value) {
    if (!Number.isFinite(value)) {
        return "No comparison";
    }

    if (value > 0) {
        return `Up ${Math.abs(value).toFixed(1)}%`;
    }

    if (value < 0) {
        return `Down ${Math.abs(value).toFixed(1)}%`;
    }

    return "No change";
}

function formatHumanDate(dateString) {
    return new Date(dateString).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    });
}

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll("\"", "&quot;")
        .replaceAll("'", "&#39;");
}
