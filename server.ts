import express from 'express';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/biscuits', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Our Biscuits - The Biscuit Bakery</title>
            <link rel="stylesheet" href="styles.css">
        </head>
        <body>
            <header>
                <nav>
                    <div class="nav-container">
                        <h1>The Biscuit Bakery</h1>
                        <ul>
                            <li><a href="/">Home</a></li>
                            <li><a href="/biscuits">Biscuits</a></li>
                            <li><a href="/recipes">Recipes</a></li>
                        </ul>
                    </div>
                </nav>
            </header>

            <main>
                <section class="biscuits-section">
                    <div class="container">
                        <h2>Our Delicious Biscuits</h2>
                        <div class="biscuit-grid">
                            <div class="biscuit-card">
                                <h3>Chocolate Chip</h3>
                                <p>Classic chocolate chip biscuits with melty chocolate chunks.</p>
                                <span class="price">$3.50</span>
                            </div>
                            <div class="biscuit-card">
                                <h3>Oatmeal Raisin</h3>
                                <p>Chewy oatmeal biscuits studded with juicy raisins.</p>
                                <span class="price">$3.25</span>
                            </div>
                            <div class="biscuit-card">
                                <h3>Shortbread</h3>
                                <p>Buttery, crumbly shortbread biscuits perfect with tea.</p>
                                <span class="price">$3.75</span>
                            </div>
                            <div class="biscuit-card">
                                <h3>Gingerbread</h3>
                                <p>Spiced gingerbread biscuits with warming cinnamon.</p>
                                <span class="price">$3.60</span>
                            </div>
                            <div class="biscuit-card">
                                <h3>Peanut Butter</h3>
                                <p>Creamy peanut butter biscuits with a soft center.</p>
                                <span class="price">$3.40</span>
                            </div>
                            <div class="biscuit-card">
                                <h3>Double Chocolate</h3>
                                <p>Rich chocolate biscuits with chocolate chips and cocoa.</p>
                                <span class="price">$3.80</span>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer>
                <div class="container">
                    <p>&copy; 2024 The Biscuit Bakery. All rights reserved.</p>
                </div>
            </footer>

            <script src="script.js"></script>
        </body>
        </html>
    `);
});

app.get('/recipes', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Biscuit Recipes - The Biscuit Bakery</title>
            <link rel="stylesheet" href="styles.css">
        </head>
        <body>
            <header>
                <nav>
                    <div class="nav-container">
                        <h1>The Biscuit Bakery</h1>
                        <ul>
                            <li><a href="/">Home</a></li>
                            <li><a href="/biscuits">Biscuits</a></li>
                            <li><a href="/recipes">Recipes</a></li>
                        </ul>
                    </div>
                </nav>
            </header>

            <main>
                <section class="recipes-section">
                    <div class="container">
                        <h2>Biscuit Recipes</h2>
                        <div class="recipe-grid">
                            <div class="recipe-card">
                                <h3>Classic Chocolate Chip Biscuits</h3>
                                <p><strong>Ingredients:</strong></p>
                                <ul>
                                    <li>2 1/4 cups all-purpose flour</li>
                                    <li>1 tsp baking soda</li>
                                    <li>1 cup butter, softened</li>
                                    <li>3/4 cup sugar</li>
                                    <li>3/4 cup brown sugar</li>
                                    <li>2 eggs</li>
                                    <li>2 cups chocolate chips</li>
                                </ul>
                                <p><strong>Instructions:</strong> Mix dry ingredients, cream butter and sugars, add eggs, combine with dry ingredients, fold in chocolate chips, bake at 375°F for 9-11 minutes.</p>
                            </div>
                            <div class="recipe-card">
                                <h3>Oatmeal Raisin Biscuits</h3>
                                <p><strong>Ingredients:</strong></p>
                                <ul>
                                    <li>1 cup butter, softened</li>
                                    <li>1 cup brown sugar</li>
                                    <li>1/2 cup sugar</li>
                                    <li>2 eggs</li>
                                    <li>1 tsp vanilla</li>
                                    <li>1 1/2 cups flour</li>
                                    <li>1 tsp baking soda</li>
                                    <li>3 cups oats</li>
                                    <li>1 cup raisins</li>
                                </ul>
                                <p><strong>Instructions:</strong> Cream butter and sugars, add eggs and vanilla, mix dry ingredients separately, combine, add oats and raisins, bake at 350°F for 10-12 minutes.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer>
                <div class="container">
                    <p>&copy; 2024 The Biscuit Bakery. All rights reserved.</p>
                </div>
            </footer>

            <script src="script.js"></script>
        </body>
        </html>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log(`🍪 Biscuit Bakery server is running on http://localhost:${PORT}`);
});