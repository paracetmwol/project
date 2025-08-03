import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { JournalEntry } from '../types';

const moodColors = {
  happy: { primary: '#10b981', secondary: '#d1fae5', accent: '#059669' },
  neutral: { primary: '#6b7280', secondary: '#f3f4f6', accent: '#4b5563' },
  sad: { primary: '#3b82f6', secondary: '#dbeafe', accent: '#2563eb' },
  excited: { primary: '#f59e0b', secondary: '#fef3c7', accent: '#d97706' },
  stressed: { primary: '#ef4444', secondary: '#fee2e2', accent: '#dc2626' },
};

export const generateJournalPDF = async (entry: JournalEntry): Promise<void> => {
  const colors = moodColors[entry.mood || 'neutral'];
  
  // A4 dimensions in pixels at 96 DPI: 794px × 1123px
  // We'll use slightly smaller width to ensure proper margins
  const A4_WIDTH = 794;
  const CONTENT_WIDTH = 674; // A4 width - 120px total margins
  
  // Create a temporary container for the PDF content
  const container = document.createElement('div');
  container.style.position = 'absolute';
  container.style.left = '-9999px';
  container.style.width = `${A4_WIDTH}px`;
  container.style.padding = '60px';
  container.style.backgroundColor = '#fdfaf5';
  container.style.boxSizing = 'border-box';
  
  // Add Google Fonts for diary-style typography
  const fontLink = document.createElement('link');
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Dancing+Script&family=Patrick+Hand&display=swap';
  document.head.appendChild(fontLink);
  
  // Add paper texture background
  container.style.backgroundImage = `
    linear-gradient(rgba(253, 250, 245, 0.8), rgba(253, 250, 245, 0.8)),
    repeating-linear-gradient(transparent, transparent 31px, #e5e5e5 31px, #e5e5e5 32px)`;
  container.style.backgroundSize = '100% 32px';
  container.style.fontFamily = "'Patrick Hand', cursive";
  
  // Create the PDF content HTML
  container.innerHTML = `
    <div style="max-width: ${CONTENT_WIDTH}px; margin: 0 auto; position: relative;">
      <!-- Header -->
      <div style="text-align: right; margin-bottom: 30px; border-bottom: 2px dashed #c3b7a9; padding-bottom: 15px;">
        <div style="font-family: 'Dancing Script', cursive; font-size: 22px; color: #5c4d3d; margin-bottom: 10px;">
          ${entry.createdAt.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
        <div style="display: inline-flex; align-items: center; gap: 12px; font-size: 20px; color: ${colors.accent};">
          <span style="opacity: 0.8;">${getMoodEmoji(entry.mood)}</span>
          <span style="font-family: 'Patrick Hand', cursive; text-transform: capitalize;">${entry.mood || 'neutral'}</span>
        </div>
      </div>
      
      <div style="text-align: center; margin-bottom: 35px;">
        <h1 style="font-family: 'Dancing Script', cursive; font-size: 42px; color: #2d2418; margin: 0; line-height: 1.2;">
          ${entry.title}
        </h1>
      </div>

      <!-- Content -->
      <div style="margin-bottom: 40px; position: relative;">
        <div style="font-size: 22px; line-height: 32px; color: #2d2418; white-space: pre-wrap; font-family: 'Patrick Hand', cursive; text-align: left; padding: 0 15px;">
          ${entry.content}
        </div>
      </div>

      <!-- Tags and Mood Reflection -->
      <div style="margin-top: 50px; border-top: 2px dashed #c3b7a9; padding-top: 20px;">
        ${entry.tags.length > 0 ? `
          <div style="margin-bottom: 25px; text-align: left;">
            <div style="font-family: 'Dancing Script', cursive; color: #5c4d3d; font-size: 20px; margin-bottom: 10px;">
              Tags:
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 8px;">
              ${entry.tags.map(tag => `
                <span style="font-family: 'Patrick Hand', cursive; color: ${colors.accent}; font-size: 18px;">
                  #${tag}
                </span>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Mood Reflection -->
        <div style="text-align: left; margin-top: 20px;">
          <div style="font-family: 'Dancing Script', cursive; color: #5c4d3d; font-size: 20px; margin-bottom: 10px;">
            Reflection:
          </div>
          <p style="font-family: 'Patrick Hand', cursive; color: #2d2418; margin: 0; font-size: 20px; line-height: 1.6;">
            ${getMoodDescription(entry.mood)}
          </p>
        </div>
      </div>

      <!-- Footer -->
      <div style="text-align: right; margin-top: 60px; padding-top: 20px;">
        <div style="font-family: 'Dancing Script', cursive; color: #5c4d3d; font-size: 20px; display: flex; align-items: center; justify-content: flex-end; gap: 8px;">
          <span style="opacity: 0.7;">✨</span>
          <span>Until next time...</span>
        </div>
        <div style="margin-top: 15px; font-family: 'Patrick Hand', cursive; color: #8b7355; font-size: 16px;">
          Page 1
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(container);

  try {
    // Generate canvas from HTML
    const canvas = await html2canvas(container, {
      scale: 2, // Higher scale for better quality
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#fdfaf5',
      width: A4_WIDTH,
      height: container.scrollHeight,
      logging: false,
    });

    // Create PDF with A4 dimensions (210mm × 297mm)
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const imgData = canvas.toDataURL('image/png');
    
    // Calculate the aspect ratio to maintain proportions
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const aspectRatio = canvas.height / canvas.width;
    
    // Calculate dimensions to fit within A4 while maintaining aspect ratio
    const imgHeight = pageWidth * aspectRatio;
    
    // If content is longer than one page, create multiple pages
    if (imgHeight > pageHeight) {
      let remainingHeight = canvas.height;
      let currentPosition = 0;
      
      while (remainingHeight > 0) {
        // Add new page if not first page
        if (currentPosition > 0) {
          pdf.addPage();
        }
        
        const heightToDraw = Math.min(canvas.height - currentPosition, (pageHeight / imgHeight) * canvas.height);
        
        pdf.addImage(
          imgData,
          'PNG',
          0, // x
          currentPosition === 0 ? 0 : -(currentPosition * (pageHeight / imgHeight)), // y
          pageWidth,
          imgHeight
        );
        
        currentPosition += heightToDraw;
        remainingHeight -= heightToDraw;
      }
    } else {
      // If content fits in one page, center it vertically
      const y = (pageHeight - imgHeight) / 2;
      pdf.addImage(imgData, 'PNG', 0, y, pageWidth, imgHeight);
    }

    // Download the PDF
    const fileName = `${entry.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_${entry.createdAt.toISOString().split('T')[0]}.pdf`;
    pdf.save(fileName);

  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Error generating PDF. Please try again.');
  } finally {
    document.body.removeChild(container);
  }
};

const getMoodEmoji = (mood?: string): string => {
  const emojis = {
    happy: '😊',
    neutral: '😐',
    sad: '😢',
    excited: '🤩',
    stressed: '😰',
  };
  return emojis[mood as keyof typeof emojis] || '😐';
};

const getMoodDescription = (mood?: string): string => {
  const descriptions = {
    happy: 'You were feeling joyful and positive during this reflection. These moments of happiness are precious and worth celebrating.',
    neutral: 'You were in a balanced, calm state of mind. Sometimes neutrality brings the clearest perspective on our thoughts.',
    sad: 'You were processing some difficult emotions. Remember that sadness is a natural part of growth and healing.',
    excited: 'You were full of energy and enthusiasm! This excitement shows your passion and zest for life.',
    stressed: 'You were dealing with some pressure or anxiety. Taking time to journal during stress shows great self-awareness.',
  };
  return descriptions[mood as keyof typeof descriptions] || descriptions.neutral;
};