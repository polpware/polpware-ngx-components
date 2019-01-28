import { GlobalEventsService } from './global-events.service';


describe('global events service', () => {
    it('ctor', () => {
        const p = new GlobalEventsService();
        expect(p).toBeDefined();
    });
});
