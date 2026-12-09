<!DOCTYPE html>
<html>
<head>
<title>Security Warning</title>
<style>
body {
  background: #050505;
  color: red;
  font-family: Arial, sans-serif;
  text-align: center;
  padding-top: 100px;
}
h1 {
  font-size: 42px;
  animation: blink 0.8s infinite;
}
@keyframes blink {
  50% { opacity: 0.2; }
}
.box {
  border: 2px solid red;
  padding: 25px;
  margin: 20px;
  border-radius: 10px;
}
p {
  color: white;
  font-size: 19px;
}
</style>
</head>
<body>

<div class="box">
<h1>⚠ YOU ARE BEING HACKED ⚠</h1>
<p>UNUSUAL ACTIVITY DETECTED</p>
<p id="status">Initialising security simulation...</p>
<p id="progress">0%</p>
</div>

<script>
let progress = 0;

let timer = setInterval(function() {
  progress++;
  document.getElementById("progress").innerHTML = progress + "%";

  if (progress >= 100) {
    clearInterval(timer);
    document.getElementById("status").innerHTML =
      "SIMULATION COMPLETE";
  }
}, 100);
</script>

</body>
</html>
