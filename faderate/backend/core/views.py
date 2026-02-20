from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from simulation.fl_engine import fl_engine

class StartSimulationView(APIView):
    def post(self, request):
        """
        Triggers a Federated Learning Round.
        """
        try:
            result = fl_engine.run_simulation_round()
            return Response(result, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class PredictView(APIView):
    def post(self, request):
        """
        Predicts adherence risk for a patient.
        Expected JSON: { 'age_group': 1, 'num_meds': 5, ... }
        """
        data = request.data
        try:
            result = fl_engine.predict(data)
            return Response(result, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)

class ModelMetricsView(APIView):
    def get(self, request):
        # In a real system, we'd return historical metrics.
        # For now, just return valid status.
        return Response({'status': 'Model Ready', 'round': 'Simulated'}, status=status.HTTP_200_OK)
