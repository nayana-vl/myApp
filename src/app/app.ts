// valentine.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {
  isAccepted = false;
  yesButtonSize = 1; // Initial scale
  noButtonText = 'No';
  
  noButtonOptions = [
    'Are you sure?', 
    'Really sure?', 
    'Last chance!', 
    'Surely not?', 
    'You might regret this!',
    'Don’t be so cold!',
    'Change of heart?',
    'You’re breaking my heart! ;('
  ];
  
  private clickCount = 0;

  onNoClick() {
    this.clickCount++;
    // Increase Yes button size
    this.yesButtonSize += 0.4;
    
    // Change No button text
    if (this.clickCount < this.noButtonOptions.length) {
      this.noButtonText = this.noButtonOptions[this.clickCount];
    } else {
      this.noButtonText = "Okay, I'll stop... just kidding!";
    }
  }

  onYesClick() {
    this.isAccepted = true;
  }
}