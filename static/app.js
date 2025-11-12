// When the page loads, add a click handler to #btnHello.
//On click: fetch("/api/hello"), parse JSON, pretty-print it into #output.
// Handle errors by showing the message in #output.
window.addEventListener('load', function() {
    document.getElementById('btnHello').addEventListener('click', function() {
        fetch('/api/hello')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok ' + response.statusText);
                }
                return response.json();
            })
            .then(data => {
                document.getElementById('output').textContent = JSON.stringify(data, null, 2);
            })
            .catch(error => {
                document.getElementById('output').textContent = 'Error: ' + error.message;
            });
    });

    document.getElementById('btnTime').addEventListener('click', function() {
        fetch('/api/time')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok ' + response.statusText);
                }
                return response.json();
            })
            .then(data => {
                document.getElementById('output').textContent = JSON.stringify(data, null, 2);
            })
            .catch(error => {
                document.getElementById('output').textContent = 'Error: ' + error.message;
            });
    });
});
