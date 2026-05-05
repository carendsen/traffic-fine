from flask import Flask, jsonify
from flask_cors import CORS
import mysql.connector

# Create a Flask web application instance
app = Flask(__name__)

# Allow the Netlify site (and any origin) to call this API
CORS(app)

DB_CONFIG = {
    "host":     "86.119.44.174",
    "port":     3306,
    "user":     "student",
    "password": "TmnvoH-0",
    # No 'database' key — student user connects without a default schema
}


# Define an API endpoint '/articles' that only accepts GET requests
@app.route('/articles', methods=['GET'])
def get_articles():
    try:
        conn = mysql.connector.connect(**DB_CONFIG)
        cursor = conn.cursor(dictionary=True)
        cursor.execute(
            "SELECT article_id, fine_amount, postal_expense "
            "FROM student.articles "
            "WHERE article_id IS NOT NULL "
            "ORDER BY article_id"
        )
        rows = cursor.fetchall()
        cursor.close()
        conn.close()
        # Convert Decimal to float so JSON serialization works
        return jsonify([
            {
                "article_id":     row["article_id"],
                "fine_amount":    float(row["fine_amount"]),
                "postal_expense": float(row["postal_expense"]),
            }
            for row in rows
        ])
    except Exception as e:
        return jsonify({"error": "An error occurred", "details": str(e)}), 500


@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "ok"})


# This block runs the app when the script is executed directly
if __name__ == '__main__':
    # Start the server on port 5000
    app.run(host='0.0.0.0', port=5000)
