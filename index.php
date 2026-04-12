<?php
$today = date('l, d M Y');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AmartBusiness AI Assistant</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="./assets/styles.css">
</head>
<body>
    <div class="page-shell">
        <aside class="hero-panel">
            <div class="brand-chip">AMARTBUSINESS</div>
            <h1>AI business assistant for smarter daily decisions.</h1>
            <p class="hero-copy">
                Track revenue, monitor spending, uncover profit trends, and ask simple questions like
                <span>"How much profit today?"</span>
            </p>

            <div class="hero-card">
                <p class="eyebrow">Today</p>
                <h2><?php echo htmlspecialchars($today, ENT_QUOTES, 'UTF-8'); ?></h2>
                <p>Keep your small business metrics, insights, and recommendations in one focused workspace.</p>
            </div>

            <div class="hero-grid">
                <div class="mini-stat">
                    <strong>Sales insights</strong>
                    <span>Daily totals and growth tracking</span>
                </div>
                <div class="mini-stat">
                    <strong>Expense tracking</strong>
                    <span>Log costs by category in seconds</span>
                </div>
                <div class="mini-stat">
                    <strong>Smart tips</strong>
                    <span>Recommendations based on your numbers</span>
                </div>
            </div>
        </aside>

        <main class="dashboard-panel">
            <section class="overview-section">
                <div class="section-heading">
                    <div>
                        <p class="eyebrow">Dashboard</p>
                        <h2>Business pulse</h2>
                    </div>
                    <button id="resetDataBtn" class="ghost-button" type="button">Reset demo data</button>
                </div>

                <div class="stats-grid">
                    <article class="stat-card accent-gold">
                        <p>Today's sales</p>
                        <h3 id="todaySales">$0.00</h3>
                        <span id="salesTrend">No sales recorded yet</span>
                    </article>
                    <article class="stat-card accent-coral">
                        <p>Today's expenses</p>
                        <h3 id="todayExpenses">$0.00</h3>
                        <span id="expenseTrend">No expenses recorded yet</span>
                    </article>
                    <article class="stat-card accent-green">
                        <p>Today's profit</p>
                        <h3 id="todayProfit">$0.00</h3>
                        <span id="profitStatus">Start adding sales and expenses</span>
                    </article>
                    <article class="stat-card accent-ink">
                        <p>7-day revenue</p>
                        <h3 id="weeklyRevenue">$0.00</h3>
                        <span id="weeklyAverage">$0.00 daily average</span>
                    </article>
                </div>
            </section>

            <section class="content-grid">
                <article class="panel-card">
                    <div class="card-heading">
                        <div>
                            <p class="eyebrow">Quick entry</p>
                            <h3>Add a sale</h3>
                        </div>
                    </div>
                    <form id="saleForm" class="entry-form">
                        <label>
                            Item or service
                            <input type="text" name="title" placeholder="e.g. Catering order" required>
                        </label>
                        <label>
                            Amount
                            <input type="number" name="amount" min="0" step="0.01" placeholder="0.00" required>
                        </label>
                        <label>
                            Date
                            <input type="date" name="date" required>
                        </label>
                        <button type="submit" class="primary-button">Save sale</button>
                    </form>
                </article>

                <article class="panel-card">
                    <div class="card-heading">
                        <div>
                            <p class="eyebrow">Quick entry</p>
                            <h3>Add an expense</h3>
                        </div>
                    </div>
                    <form id="expenseForm" class="entry-form">
                        <label>
                            Expense name
                            <input type="text" name="title" placeholder="e.g. Transport" required>
                        </label>
                        <label>
                            Category
                            <select name="category" required>
                                <option value="Operations">Operations</option>
                                <option value="Inventory">Inventory</option>
                                <option value="Transport">Transport</option>
                                <option value="Marketing">Marketing</option>
                                <option value="Utilities">Utilities</option>
                            </select>
                        </label>
                        <label>
                            Amount
                            <input type="number" name="amount" min="0" step="0.01" placeholder="0.00" required>
                        </label>
                        <label>
                            Date
                            <input type="date" name="date" required>
                        </label>
                        <button type="submit" class="primary-button">Save expense</button>
                    </form>
                </article>

                <article class="panel-card insights-card">
                    <div class="card-heading">
                        <div>
                            <p class="eyebrow">AI recommendations</p>
                            <h3>What deserves attention</h3>
                        </div>
                    </div>
                    <div id="recommendations" class="recommendation-list"></div>
                </article>

                <article class="panel-card chat-card">
                    <div class="card-heading">
                        <div>
                            <p class="eyebrow">Assistant chat</p>
                            <h3>Ask your business</h3>
                        </div>
                    </div>
                    <div id="chatMessages" class="chat-messages"></div>
                    <form id="chatForm" class="chat-form">
                        <input id="chatInput" type="text" placeholder="Ask: How much profit today?" required>
                        <button type="submit" class="primary-button">Ask</button>
                    </form>
                </article>

                <article class="panel-card table-card">
                    <div class="card-heading">
                        <div>
                            <p class="eyebrow">Latest sales</p>
                            <h3>Recent income</h3>
                        </div>
                    </div>
                    <div id="salesList" class="record-list"></div>
                </article>

                <article class="panel-card table-card">
                    <div class="card-heading">
                        <div>
                            <p class="eyebrow">Latest expenses</p>
                            <h3>Recent costs</h3>
                        </div>
                    </div>
                    <div id="expenseList" class="record-list"></div>
                </article>
            </section>
        </main>
    </div>

    <script src="./assets/app.js"></script>
</body>
</html>
