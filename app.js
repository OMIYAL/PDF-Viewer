// Register your Syncfusion license key
ej.base.registerLicense('YOUR_LICENSE_KEY_HERE');

// Initialize PDF Viewer with CDN resourceUrl
var pdfviewer = new ej.pdfviewer.PdfViewer({
  resourceUrl: 'https://cdn.syncfusion.com/ej2/32.2.3/dist/ej2-pdfviewer-lib'
});

// Inject all modules
ej.pdfviewer.PdfViewer.Inject(
  ej.pdfviewer.TextSelection,
  ej.pdfviewer.TextSearch,
  ej.pdfviewer.Print,
  ej.pdfviewer.Navigation,
  ej.pdfviewer.Toolbar,
  ej.pdfviewer.Magnification,
  ej.pdfviewer.Annotation,
  ej.pdfviewer.FormDesigner,
  ej.pdfviewer.FormFields,
  ej.pdfviewer.PageOrganizer
);

// Render viewer
pdfviewer.appendTo('#PdfViewer');

// Handle file upload
document.getElementById('fileInput').addEventListener('change', function(event) {
  var file = event.target.files[0];
  var errorDiv = document.getElementById('errorMessage');
  var loadingDiv = document.getElementById('loadingMessage');

  errorDiv.style.display = 'none';
  errorDiv.textContent = '';

  if (!file || file.type !== 'application/pdf') {
    errorDiv.textContent = '⚠️ Please upload a valid PDF file';
    errorDiv.style.display = 'block';
    return;
  }

  loadingDiv.style.display = 'block';

  var fileReader = new FileReader();

  fileReader.onload = function() {
    try {
      var typedArray = new Uint8Array(fileReader.result);
      var blob = new Blob([typedArray], { type: 'application/pdf' });
      var url = URL.createObjectURL(blob);
      pdfviewer.load(url, '');
    } catch(err) {
      errorDiv.textContent = '⚠️ Failed to load PDF';
      errorDiv.style.display = 'block';
      console.error(err);
    } finally {
      loadingDiv.style.display = 'none';
    }
  };

  fileReader.onerror = function() {
    errorDiv.textContent = '⚠️ Failed to read file';
    errorDiv.style.display = 'block';
    loadingDiv.style.display = 'none';
  };

  fileReader.readAsArrayBuffer(file);
});