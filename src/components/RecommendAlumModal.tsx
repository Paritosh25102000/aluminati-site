
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useToast } from '@/hooks/use-toast';

interface RecommendAlumModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RecommendAlumModal: React.FC<RecommendAlumModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !contact.trim()) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Create mailto link to send email
      const subject = encodeURIComponent('New Alumni Recommendation');
      const body = encodeURIComponent(`Hi,

I would like to recommend the following alumni for Aluminati:

Name: ${name}
LinkedIn/Email: ${contact}

Best regards`);
      
      const mailtoUrl = `mailto:raikarparitosh@gmail.com?subject=${subject}&body=${body}`;
      window.location.href = mailtoUrl;

      toast({
        title: "Recommendation Sent!",
        description: "Thank you for your recommendation. We'll review it soon.",
      });

      // Reset form and close modal
      setName('');
      setContact('');
      onClose();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send recommendation. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md font-sans">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif font-normal">Recommend an alum</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name" className="text-sm font-medium">
              Alumni Name *
            </Label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter full name"
              className="mt-1"
              required
            />
          </div>
          
          <div>
            <Label htmlFor="contact" className="text-sm font-medium">
              LinkedIn Profile or Email *
            </Label>
            <Input
              id="contact"
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="LinkedIn URL or email address"
              className="mt-1"
              required
            />
          </div>
          
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1"
            >
              {isSubmitting ? 'Sending...' : 'Send Recommendation'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default RecommendAlumModal;
