import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CakeBakingFactory } from '../../../../';
import { CakeDecorationRenderElement, CakeRenderScene } from '../../../models/cake-rendering';
import { CakeRenderingService } from '../../../services/cake-rendering-service';
import { CakeService } from '../../../services/cake-service';
import { CakePreview } from './cake-preview';

describe('CakePreview', () => {
  let component: CakePreview;
  let fixture: ComponentFixture<CakePreview>;
  let scene: CakeRenderScene;
  let element: CakeDecorationRenderElement;
  let svg: SVGSVGElement;
  let handle: SVGRectElement;

  beforeEach(async () => {
    const decoration = CakeBakingFactory.eINSTANCE.createDecoration();
    element = {
      type: 'decoration',
      decoration,
      x: 100,
      y: 100,
      width: 40,
      height: 40,
      assetUrl: 'assets/svg/decoration/strawberry.svg',
    };
    scene = { width: 500, height: 300, elements: [element] };

    await TestBed.configureTestingModule({
      imports: [CakePreview],
      providers: [
        { provide: CakeService, useValue: { cakeView: () => null } },
        { provide: CakeRenderingService, useValue: { buildScene: () => scene } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CakePreview);
    component = fixture.componentInstance;

    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    handle = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    svg.append(handle);
    Object.defineProperties(svg, {
      getBoundingClientRect: {
        value: () => ({ left: 0, top: 0, width: 500, height: 300 }),
      },
      setPointerCapture: { value: () => {} },
    });
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('resizes a decoration proportionally while keeping its center fixed', () => {
    component.startDecorationTransform(
      pointerEvent(handle, 140, 140),
      element.decoration,
      'resize',
    );
    component.moveDecoration(pointerEvent(svg, 160, 160));

    const bounds = component.elementBounds(element);
    expect(bounds.x).toBeCloseTo(80);
    expect(bounds.y).toBeCloseTo(80);
    expect(bounds.width).toBeCloseTo(80);
    expect(bounds.height).toBeCloseTo(80);
  });

  it('rotates a decoration around its center', () => {
    component.startDecorationTransform(pointerEvent(handle, 120, 82), element.decoration, 'rotate');
    component.moveDecoration(pointerEvent(svg, 138, 120));

    expect(component.elementBounds(element).rotation).toBeCloseTo(90);
  });

  it('rotates continuously across the angle boundary', () => {
    component.startDecorationTransform(
      pointerEvent(handle, 100, 120.35),
      element.decoration,
      'rotate',
    );
    component.moveDecoration(pointerEvent(svg, 100, 119.65));

    expect(component.elementBounds(element).rotation).toBeCloseTo(2, 1);
  });

  it('deselects a decoration when the user presses elsewhere in the document', () => {
    component.startDecorationDrag(pointerEvent(handle, 120, 120), element);
    expect(component.selectedDecorationElement()).toBe(element);

    document.dispatchEvent(new Event('pointerdown'));

    expect(component.selectedDecorationElement()).toBeNull();
  });
});

function pointerEvent(
  currentTarget: SVGGraphicsElement | SVGSVGElement,
  clientX: number,
  clientY: number,
): PointerEvent {
  return {
    currentTarget,
    clientX,
    clientY,
    pointerId: 1,
    preventDefault: () => {},
    stopPropagation: () => {},
  } as unknown as PointerEvent;
}
