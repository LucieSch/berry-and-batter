import { HttpClient } from '@angular/common/http';
import { Component, effect, inject, input, signal } from '@angular/core';
import { SafeHtmlPipe } from '../../../../pipes/safe-html-pipe';

@Component({
  imports: [SafeHtmlPipe],
  selector: 'g[appSvgRenderer]',
  styleUrl: './svg-renderer.css',
  templateUrl: './svg-renderer.html',
})
export class SvgRenderer {
  private _http = inject(HttpClient);

  assetUrl = input.required<string>();
  x = input.required<number>();
  y = input.required<number>();
  width = input.required<number>();
  height = input.required<number>();
  topColor = input.required<string>();
  sideColor = input.required<string>();
  detailColor = input.required<string>();

  svgContent = signal('');
  viewBox = signal<string | null>(null);

  constructor() {
    effect(() => {
      const url = this.assetUrl();

      this._http.get(url, { responseType: 'text' }).subscribe((svg) => {
        // Extract original view box and children of the original SVG root
        const parser = new DOMParser();
        const document = parser.parseFromString(svg, 'image/svg+xml');
        const root = document.documentElement;

        const viewBox = root.getAttribute('viewBox');
        const content = root.innerHTML;
        this.svgContent.set(content);
        this.viewBox.set(viewBox);
      });
    });
  }
}
