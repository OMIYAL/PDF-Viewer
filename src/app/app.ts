import { Component, signal, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  PdfViewerComponent,
  PdfViewerModule,
  LinkAnnotationService,
  BookmarkViewService,
  MagnificationService,
  ThumbnailViewService,
  ToolbarService,
  NavigationService,
  AnnotationService,
  TextSearchService,
  TextSelectionService,
  PrintService,
  FormDesignerService,
  FormFieldsService,
  PageOrganizerService
} from '@syncfusion/ej2-angular-pdfviewer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, PdfViewerModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  providers: [
    LinkAnnotationService,
    BookmarkViewService,
    MagnificationService,
    ThumbnailViewService,
    ToolbarService,
    NavigationService,
    AnnotationService,
    TextSearchService,
    TextSelectionService,
    PrintService,
    FormDesignerService,
    FormFieldsService,
    PageOrganizerService
  ]
})
export class App implements AfterViewInit {
  @ViewChild('pdfViewer') pdfViewer!: PdfViewerComponent;

  isLoading = signal(false);
  error = signal<string | null>(null);

  zoomLevel = signal(100);
  isMarking = signal(false);
  currentPage = signal(1);
  totalPages = signal(0);
  isViewerReady = signal(false);

  // --- File Upload ---
  onFileSelected(event: any) {
    const file = event.target.files[0];
    this.error.set(null);

    if (!file || file.type !== 'application/pdf') {
      this.error.set('Please upload a valid PDF file');
      return;
    }

    this.isLoading.set(true);
    const fileReader = new FileReader();

    fileReader.onload = () => {
      try {
        const typedArray = new Uint8Array(fileReader.result as ArrayBuffer);
        const blob = new Blob([typedArray], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);

        if (this.pdfViewer && this.isViewerReady()) {
          this.pdfViewer.load(url, '');
          setTimeout(() => {
            if (this.pdfViewer?.pageCount) {
              this.totalPages.set(this.pdfViewer.pageCount);
              this.currentPage.set(1);
            }
          }, 500);
        } else if (!this.isViewerReady()) {
          this.error.set('PDF viewer is still initializing. Please try again.');
        }
      } catch (err) {
        this.error.set(err instanceof Error ? err.message : 'Failed to load PDF');
        console.error('PDF loading error:', err);
      } finally {
        this.isLoading.set(false);
      }
    };

    fileReader.onerror = () => {
      this.error.set('Failed to read file');
      this.isLoading.set(false);
    };

    fileReader.readAsArrayBuffer(file);
  }

  // --- Zoom ---
  // --- Zoom (Syncfusion handles via toolbar) ---
  zoomIn() {
    this.zoomLevel.update(z => Math.min(z + 20, 400));
  }

  zoomOut() {
    this.zoomLevel.update(z => Math.max(z - 20, 50));
  }

  // --- Pan ---
  private scrollViewer(x: number, y: number) {
    const el = document.querySelector('#pdfViewer_viewerContainer') as HTMLElement;
    el?.scrollBy(x, y);
  }

  panUp()    { this.scrollViewer(0, -80); }
  panDown()  { this.scrollViewer(0,  80); }
  panLeft()  { this.scrollViewer(-80, 0); }
  panRight() { this.scrollViewer( 80, 0); }

  // --- Page Navigation ---
  nextPage() {
    if (this.pdfViewer && this.currentPage() < this.totalPages()) {
      this.pdfViewer.navigation?.goToPage(this.currentPage() + 1);
    }
  }

  previousPage() {
    if (this.pdfViewer && this.currentPage() > 1) {
      this.pdfViewer.navigation?.goToPage(this.currentPage() - 1);
    }
  }

  onPageChanged(event: any) {
    if (this.pdfViewer) {
      this.currentPage.set(this.pdfViewer.currentPageNumber);
      this.totalPages.set(this.pdfViewer.pageCount);
    }
  }

  // --- Annotation toggle ---
  toggleMarking() {
    const next = !this.isMarking();
    this.isMarking.set(next);

    const viewer = (document.getElementById('pdfViewer') as any)?.ej2_instances?.[0];
    if (viewer) {
      viewer.annotationModule.setAnnotationMode(next ? 'Ink' : 'None');
    }
  }

  onDocumentLoaded() {
    this.isViewerReady.set(true);
    if (this.pdfViewer?.pageCount) {
      this.totalPages.set(this.pdfViewer.pageCount);
    }
  }

  ngAfterViewInit() {
    // Mark viewer as ready after a short delay to allow initialization
    setTimeout(() => {
      if (this.pdfViewer) {
        this.isViewerReady.set(true);
      }
    }, 500);
  }
}