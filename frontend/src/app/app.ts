import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TicketService } from './ticket.service';
import { Ticket } from './ticket.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  // ensure tickets is always defined so *ngIf checks don't break
  tickets: Ticket[] = [];

  constructor(private ticketService: TicketService) {}

  ngOnInit(): void {
    this.ticketService.getTickets().subscribe({
      next: (data: any[]) => {
        console.log('raw API data (angular):', data);

        // Normalize keys (supports camelCase or PascalCase from backend)
        this.tickets = (data || []).map((t: any) => ({
          id: t.id ?? t.Id,
          shortDescription: t.shortDescription ?? t.ShortDescription,
          description: t.description ?? t.Description,
          createdDate: t.createdDate ?? t.CreatedDate,
          severity: t.severity ?? t.Severity,
          targetDate: t.targetDate ?? t.TargetDate ?? null,
          status: t.status ?? t.Status
        }));

        console.log('normalized tickets for template:', this.tickets, 'length=', this.tickets.length);
      },
      error: (err) => {
        console.error('API error (angular):', err);
      }
    });
  }
}
