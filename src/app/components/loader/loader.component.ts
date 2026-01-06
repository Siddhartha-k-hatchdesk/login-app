import { Component } from '@angular/core';
import { LoadingServiceService } from '../../services/loading-service.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-loader',
  standalone: false,
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.css'
})
export class LoaderComponent {
  loading$!: Observable<boolean>;
  
constructor(private loaderService: LoadingServiceService) {
   this.loading$ = this.loaderService.loading$;
}
}
