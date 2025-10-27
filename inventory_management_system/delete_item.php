<?php
include 'db.php';
$id = $_POST['id'];
$conn->query("DELETE FROM items WHERE id = $id");
$conn->close();
?>
