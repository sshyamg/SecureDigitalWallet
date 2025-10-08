import { encryptSubmissionData, decryptSubmissionData } from './encryption.js';

// Shared submission store for admin dashboard
class SubmissionStore {
  constructor() {
    this.submissions = this.loadSubmissions();
    this.listeners = [];
  }

  // Load submissions from localStorage (encrypted)
  loadSubmissions() {
    try {
      const stored = localStorage.getItem('adminSubmissions');
      if (stored) {
        const encryptedSubmissions = JSON.parse(stored);
        // Decrypt submissions for use in the application
        return encryptedSubmissions.map(submission => decryptSubmissionData(submission));
      }
    } catch (error) {
      console.error('Error loading submissions:', error);
    }
    
    // Return empty array - no default demo data for security
    return [];
  }

  // Save submissions to localStorage (encrypted)
  saveSubmissions() {
    try {
      // Encrypt submissions before storing
      const encryptedSubmissions = this.submissions.map(submission => encryptSubmissionData(submission));
      localStorage.setItem('adminSubmissions', JSON.stringify(encryptedSubmissions));
      this.notifyListeners();
      console.log('Submissions saved with encryption');
    } catch (error) {
      console.error('Error saving submissions:', error);
    }
  }

  // Add a new submission (when user uploads document)
  addSubmission(documentData) {
    const newSubmission = {
      id: Date.now(),
      username: documentData.username,
      name: documentData.name || 'Not found',
      dob: documentData.dob || 'N/A',
      address: documentData.address || 'Not found',
      mobile: documentData.mobile || 'Not found',
      aadhaar: documentData.aadhaar || 'Not found',
      status: 'pending',
      submittedAt: new Date().toISOString(),
      originalData: documentData // Store complete original data
    };

    // Check if user already exists, update if so
    const existingIndex = this.submissions.findIndex(s => s.username === documentData.username);
    if (existingIndex >= 0) {
      this.submissions[existingIndex] = { ...this.submissions[existingIndex], ...newSubmission };
      console.log('Updated existing submission for user:', documentData.username);
    } else {
      this.submissions.push(newSubmission);
      console.log('Added new submission for user:', documentData.username);
    }

    this.saveSubmissions();
    console.log('Current submissions count:', this.submissions.length);
    console.log('Submission data:', newSubmission);
    return newSubmission;
  }

  // Get all submissions
  getSubmissions() {
    return this.submissions;
  }

  // Update submission status
  updateSubmissionStatus(id, status) {
    const submission = this.submissions.find(s => s.id === id);
    if (submission) {
      submission.status = status;
      submission.verifiedAt = new Date().toISOString();
      this.saveSubmissions();
      return submission;
    }
    return null;
  }

  // Find submission by username
  findByUsername(username) {
    return this.submissions.find(s => s.username === username);
  }

  // Subscribe to changes
  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  // Notify all listeners of changes
  notifyListeners() {
    this.listeners.forEach(listener => listener(this.submissions));
  }
}

// Create singleton instance
export const submissionStore = new SubmissionStore();