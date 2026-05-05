import mysql.connector

conn = mysql.connector.connect(
    host="86.119.44.174",
    port=3306,
    user="student",
    password="TmnvoH-0"
)

cursor = conn.cursor(dictionary=True)
cursor.execute("SELECT article_id, fine_amount, postal_expense FROM student.articles WHERE article_id IS NOT NULL ORDER BY article_id")
rows = cursor.fetchall()

print(f"{'Article ID':<12} {'Fine Amount':>12} {'Postal Expense':>15} {'Total':>10}")
print("-" * 52)
for row in rows:
    fine = float(row['fine_amount'])
    postal = float(row['postal_expense'])
    total = fine + postal
    print(f"{row['article_id']:<12} €{fine:>10.2f} €{postal:>12.2f} €{total:>8.2f}")

cursor.close()
conn.close()
