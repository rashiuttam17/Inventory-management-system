<?php
include 'db.php';

$name = $_POST['name'];
$quantity = $_POST['quantity'];
$price = $_POST['price'];

$sql = "INSERT INTO items (name, quantity, price) VALUES ('$name', '$quantity', '$price')";
$conn->query($sql);
$conn->close();
?>
